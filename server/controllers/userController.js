import mongoose from "mongoose";
import User from "../models/user.js";
import Notice from "../models/notification.js";
import { createJWT } from "../utils/index.js";

// Helper: Remove password before sending user data
const getSafeUser = (user) => {
  const userObject = user.toObject();
  delete userObject.password;
  return userObject;
};

// Helper: Validate MongoDB ObjectId
const isValidId = (id) => mongoose.isValidObjectId(id);

// Helper: Handle errors
const handleError = (res, error) => {
  console.error(error);

  const statusCode =
    error.name === "ValidationError" ||
    error.name === "CastError"
      ? 400
      : 500;

  return res.status(statusCode).json({
    status: false,
    message: error.message || "Something went wrong.",
  });
};

// REGISTER USER
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, title } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      typeof role !== "string" ||
      typeof title !== "string"
    ) {
      return res.status(400).json({
        status: false,
        message: "Please provide all required fields.",
      });
    }

    if (
      !name.trim() ||
      !email.trim() ||
      !role.trim() ||
      !title.trim() ||
      !password
    ) {
      return res.status(400).json({
        status: false,
        message: "Please provide all required fields.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        status: false,
        message: "Password must contain at least 8 characters.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        status: false,
        message: "Please provide a valid email address.",
      });
    }

    const userExist = await User.findOne({
      email: normalizedEmail,
    });

    if (userExist) {
      return res.status(409).json({
        status: false,
        message: "User already exists.",
      });
    }

    // Public registration must never grant administrator privileges.
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: role.trim(),
      title: title.trim(),
      isAdmin: false,
    });

    return res.status(201).json({
      status: true,
      user: getSafeUser(user),
      message: "User registered successfully.",
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// LOGIN USER
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        status: false,
        message: "Email and password are required.",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        status: false,
        message: "Invalid email or password.",
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        status: false,
        message: "User account has been deactivated.",
      });
    }

    createJWT(res, user._id.toString());

    return res.status(200).json({
      status: true,
      user: getSafeUser(user),
      message: "Login successful.",
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// LOGOUT USER
export const logoutUser = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    return res.status(200).json({
      status: true,
      message: "Logout successful.",
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// GET TEAM
export const getTeamList = async (req, res) => {
  try {
    const users = await User.find({ isActive: true })
      .select("-password")
      .sort({ _id: -1 });

    return res.status(200).json({
      status: true,
      users,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// GET NOTIFICATIONS
export const getNotificationsList = async (req, res) => {
  try {
    const { userId } = req.user;

    const notifications = await Notice.find({
      team: userId,
      isRead: { $nin: [userId] },
    })
      .populate("task", "title")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      status: true,
      notifications,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// UPDATE PROFILE
export const updateUserProfile = async (req, res) => {
  try {
    const { userId, isAdmin } = req.user;
    const { _id } = req.body;

    const targetId = isAdmin && _id ? _id : userId;

    if (!isValidId(targetId)) {
      return res.status(400).json({
        status: false,
        message: "Invalid user ID.",
      });
    }

    const user = await User.findById(targetId);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    if (req.body.name !== undefined) {
      if (
        typeof req.body.name !== "string" ||
        !req.body.name.trim()
      ) {
        return res.status(400).json({
          status: false,
          message: "Name cannot be empty.",
        });
      }

      user.name = req.body.name.trim();
    }

    if (req.body.title !== undefined) {
      if (
        typeof req.body.title !== "string" ||
        !req.body.title.trim()
      ) {
        return res.status(400).json({
          status: false,
          message: "Invalid title.",
        });
      }

      user.title = req.body.title.trim();
    }

    if (req.body.role !== undefined) {
      if (
        typeof req.body.role !== "string" ||
        !req.body.role.trim()
      ) {
        return res.status(400).json({
          status: false,
          message: "Invalid role.",
        });
      }

      user.role = req.body.role.trim();
    }

    const updatedUser = await user.save();

    return res.status(200).json({
      status: true,
      message: "Profile updated successfully.",
      user: getSafeUser(updatedUser),
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// MARK NOTIFICATION AS READ
export const markNotificationRead = async (req, res) => {
  try {
    const { userId } = req.user;
    const { isReadType, id } = req.query;

    if (isReadType === "all") {
      await Notice.updateMany(
        {
          team: userId,
          isRead: { $nin: [userId] },
        },
        {
          $addToSet: { isRead: userId },
        }
      );

      return res.status(200).json({
        status: true,
        message: "All notifications marked as read.",
      });
    }

    if (!id || !isValidId(id)) {
      return res.status(400).json({
        status: false,
        message: "A valid notification ID is required.",
      });
    }

    const notification = await Notice.findOneAndUpdate(
      {
        _id: id,
        team: userId,
        isRead: { $nin: [userId] },
      },
      {
        $addToSet: { isRead: userId },
      }
    );

    if (!notification) {
      return res.status(404).json({
        status: false,
        message: "Notification not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Notification marked as read.",
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// CHANGE PASSWORD
export const changeUserPassword = async (req, res) => {
  try {
    const { userId } = req.user;
    const { password } = req.body;

    if (
      typeof password !== "string" ||
      password.length < 8
    ) {
      return res.status(400).json({
        status: false,
        message: "Password must contain at least 8 characters.",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    user.password = password;

    await user.save();

    return res.status(200).json({
      status: true,
      message: "Password changed successfully.",
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// ACTIVATE / DEACTIVATE USER
export const activateUserProfile = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid user ID.",
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    if (typeof req.body.isActive !== "boolean") {
      return res.status(400).json({
        status: false,
        message: "A valid isActive value is required.",
      });
    }

    user.isActive = req.body.isActive;

    await user.save();

    return res.status(200).json({
      status: true,
      message: `User account has been ${
        user.isActive ? "activated" : "disabled"
      }.`,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// DELETE USER
export const deleteUserProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.user;

    if (!isValidId(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid user ID.",
      });
    }

    // Prevent an administrator from deleting their own account.
    if (id === userId) {
      return res.status(400).json({
        status: false,
        message: "You cannot delete your own account.",
      });
    }

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "User deleted successfully.",
    });
  } catch (error) {
    return handleError(res, error);
  }
};