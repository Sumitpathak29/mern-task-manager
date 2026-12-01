import express from "express";

import {
  isAdminRoute,
  protectRoute,
} from "../middlewares/authMiddleware.js";

import {
  activateUserProfile,
  changeUserPassword,
  deleteUserProfile,
  getNotificationsList,
  getTeamList,
  loginUser,
  logoutUser,
  markNotificationRead,
  registerUser,
  updateUserProfile,
} from "../controllers/userController.js";

const router = express.Router();

// Authentication
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

// Team management (Admin only)
router.get(
  "/get-team",
  protectRoute,
  isAdminRoute,
  getTeamList
);

// Notifications
router.get(
  "/notifications",
  protectRoute,
  getNotificationsList
);

router.put(
  "/read-noti",
  protectRoute,
  markNotificationRead
);

// Profile management
router.put(
  "/profile",
  protectRoute,
  updateUserProfile
);

// Password management
router.put(
  "/change-password",
  protectRoute,
  changeUserPassword
);

// Admin user management
router.put(
  "/:id",
  protectRoute,
  isAdminRoute,
  activateUserProfile
);

router.delete(
  "/:id",
  protectRoute,
  isAdminRoute,
  deleteUserProfile
);

export default router;