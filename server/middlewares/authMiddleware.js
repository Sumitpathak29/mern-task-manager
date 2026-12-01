import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/user.js";

// Middleware to protect routes
const protectRoute = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        status: false,
        message: "Not authorized. Try login again.",
      });
    }

    // Check whether JWT secret is configured
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing from environment variables.");

      return res.status(500).json({
        status: false,
        message: "Server authentication configuration error.",
      });
    }

    // Verify JWT token
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    // Validate decoded token
    if (
      !decodedToken ||
      typeof decodedToken !== "object" ||
      !decodedToken.userId ||
      !mongoose.Types.ObjectId.isValid(decodedToken.userId)
    ) {
      return res.status(401).json({
        status: false,
        message: "Invalid authentication token.",
      });
    }

    // Find user in database
    const user = await User.findById(decodedToken.userId).select(
      "isAdmin email isActive"
    );

    if (!user) {
      return res.status(401).json({
        status: false,
        message: "User not found.",
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        status: false,
        message: "User account is inactive.",
      });
    }

    // Attach user information to request
    req.user = {
      email: user.email,
      isAdmin: user.isAdmin,
      userId: user._id.toString(),
    };

    next();
  } catch (error) {
    console.error("Authentication error:", error.message);

    return res.status(401).json({
      status: false,
      message: "Not authorized. Try login again.",
    });
  }
};

// Middleware to restrict access to administrators
const isAdminRoute = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    return next();
  }

  return res.status(403).json({
    status: false,
    message: "Not authorized as admin.",
  });
};

export { protectRoute, isAdminRoute };