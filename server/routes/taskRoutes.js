
import express from "express";

import {
  createSubTask,
  createTask,
  dashboardStatistics,
  deleteRestoreTask,
  duplicateTask,
  getTask,
  getTasks,
  postTaskActivity,
  trashTask,
  updateTask,
} from "../controllers/taskController.js";

import {
  isAdminRoute,
  protectRoute,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

// Create task
router.post("/create", protectRoute, isAdminRoute, createTask);

// Duplicate task
router.post("/duplicate/:id", protectRoute, isAdminRoute, duplicateTask);

// Post task activity
router.post("/activity/:id", protectRoute, postTaskActivity);

// Dashboard statistics
router.get("/dashboard", protectRoute, dashboardStatistics);

// Get all tasks
router.get("/", protectRoute, getTasks);

// Get single task
router.get("/:id", protectRoute, getTask);

// Create subtask
router.put(
  "/create-subtask/:id",
  protectRoute,
  isAdminRoute,
  createSubTask
);

// Update task
router.put("/update/:id", protectRoute, isAdminRoute, updateTask);

// Move task to trash
router.put("/:id", protectRoute, isAdminRoute, trashTask);

// Delete or restore a specific task
router.delete(
  "/delete-restore/:id",
  protectRoute,
  isAdminRoute,
  deleteRestoreTask
);

// Delete or restore tasks without a specific ID
router.delete(
  "/delete-restore",
  protectRoute,
  isAdminRoute,
  deleteRestoreTask
);

export default router;