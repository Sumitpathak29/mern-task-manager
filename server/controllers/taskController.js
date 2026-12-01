import mongoose from "mongoose";
import Notice from "../models/notification.js";
import Task from "../models/task.js";
import User from "../models/user.js";

const validStages = ["todo", "in progress", "completed"];
const validPriorities = ["high", "medium", "normal", "low"];

const validActivityTypes = [
  "assigned",
  "started",
  "in progress",
  "bug",
  "completed",
  "commented",
];

const isValidId = (id) => mongoose.isValidObjectId(id);

const sendError = (res, error) => {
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

// CREATE TASK
export const createTask = async (req, res) => {
  try {
    const { userId } = req.user;
    const { title, team, stage, date, priority, assets } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({
        status: false,
        message: "Task title is required.",
      });
    }

    if (!Array.isArray(team) || team.length === 0) {
      return res.status(400).json({
        status: false,
        message: "At least one team member is required.",
      });
    }

    if (!team.every(isValidId)) {
      return res.status(400).json({
        status: false,
        message: "Invalid team member ID.",
      });
    }

    const normalizedStage = stage?.toLowerCase() || "todo";
    const normalizedPriority = priority?.toLowerCase() || "normal";

    if (!validStages.includes(normalizedStage)) {
      return res.status(400).json({
        status: false,
        message: "Invalid task stage.",
      });
    }

    if (!validPriorities.includes(normalizedPriority)) {
      return res.status(400).json({
        status: false,
        message: "Invalid task priority.",
      });
    }

    const taskDate = date ? new Date(date) : new Date();

    if (Number.isNaN(taskDate.getTime())) {
      return res.status(400).json({
        status: false,
        message: "Invalid task date.",
      });
    }

    const text =
      `New task has been assigned to you and ${
        team.length - 1
      } others. The task priority is set at ${normalizedPriority} priority, so check and act accordingly. The task date is ${taskDate.toDateString()}. Thank you!!!`;

    const activity = {
      type: "assigned",
      activity: text,
      by: userId,
    };

    const task = await Task.create({
      title: title.trim(),
      team,
      stage: normalizedStage,
      date: taskDate,
      priority: normalizedPriority,
      assets: Array.isArray(assets) ? assets : [],
      activities: [activity],
    });

    await Notice.create({
      team,
      text,
      task: task._id,
    });

    return res.status(201).json({
      status: true,
      task,
      message: "Task created successfully.",
    });
  } catch (error) {
    return sendError(res, error);
  }
};

// DUPLICATE TASK
export const duplicateTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid task ID.",
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        status: false,
        message: "Task not found.",
      });
    }

    const newTask = await Task.create({
      title: `${task.title} - Duplicate`,
      date: task.date,
      priority: task.priority,
      stage: task.stage,
      team: task.team,
      subTasks: task.subTasks,
      assets: task.assets,
      activities: task.activities,
      isTrashed: false,
    });

    let text = "New task has been assigned to you";

    if (task.team.length > 1) {
      text += ` and ${task.team.length - 1} others.`;
    }

    text += ` The task priority is set at ${task.priority} priority, so check and act accordingly. The task date is ${task.date.toDateString()}. Thank you!!!`;

    await Notice.create({
      team: task.team,
      text,
      task: newTask._id,
    });

    return res.status(201).json({
      status: true,
      message: "Task duplicated successfully.",
      task: newTask,
    });
  } catch (error) {
    return sendError(res, error);
  }
};

// POST ACTIVITY
export const postTaskActivity = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, isAdmin } = req.user;
    const { type, activity } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid task ID.",
      });
    }

    if (!validActivityTypes.includes(type)) {
      return res.status(400).json({
        status: false,
        message: "Invalid activity type.",
      });
    }

    if (!activity?.trim()) {
      return res.status(400).json({
        status: false,
        message: "Activity description is required.",
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        status: false,
        message: "Task not found.",
      });
    }

    // Only admins or assigned team members can post activities.
    if (
      !isAdmin &&
      !task.team.some((member) => member.toString() === userId)
    ) {
      return res.status(403).json({
        status: false,
        message: "You are not authorized to access this task.",
      });
    }

    if (task.isTrashed) {
      return res.status(400).json({
        status: false,
        message: "Cannot add activity to a trashed task.",
      });
    }

    task.activities.push({
      type,
      activity: activity.trim(),
      by: userId,
    });

    await task.save();

    return res.status(200).json({
      status: true,
      message: "Activity posted successfully.",
    });
  } catch (error) {
    return sendError(res, error);
  }
};

// DASHBOARD STATISTICS
export const dashboardStatistics = async (req, res) => {
  try {
    const { userId, isAdmin } = req.user;

    const query = {
      isTrashed: false,
    };

    if (!isAdmin) {
      query.team = userId;
    }

    const allTasks = await Task.find(query)
      .populate({
        path: "team",
        select: "name role title email",
      })
      .sort({ _id: -1 });

    const users = await User.find({ isActive: true })
      .select("name title role isAdmin createdAt")
      .limit(10)
      .sort({ _id: -1 });

    const groupedTasks = allTasks.reduce((result, task) => {
      result[task.stage] = (result[task.stage] || 0) + 1;
      return result;
    }, {});

    const groupedPriority = Object.entries(
      allTasks.reduce((result, task) => {
        result[task.priority] = (result[task.priority] || 0) + 1;
        return result;
      }, {})
    ).map(([name, total]) => ({
      name,
      total,
    }));

    const totalTasks = allTasks.length;
    const last10Tasks = allTasks.slice(0, 10);

    const summary = {
      totalTasks,
      last10Task: last10Tasks,
      users: isAdmin ? users : [],
      tasks: groupedTasks,
      graphData: groupedPriority,
    };

    return res.status(200).json({
      status: true,
      message: "Successfully",
      ...summary,
    });
  } catch (error) {
    return sendError(res, error);
  }
};

// GET TASKS
export const getTasks = async (req, res) => {
  try {
    const { stage, isTrashed } = req.query;
    const { userId, isAdmin } = req.user;

    const query = {
      isTrashed: isTrashed === "true",
    };

    if (stage) {
      if (!validStages.includes(stage.toLowerCase())) {
        return res.status(400).json({
          status: false,
          message: "Invalid task stage.",
        });
      }

      query.stage = stage.toLowerCase();
    }

    if (!isAdmin) {
      query.team = userId;
    }

    const tasks = await Task.find(query)
      .populate({
        path: "team",
        select: "name title email",
      })
      .sort({ _id: -1 });

    return res.status(200).json({
      status: true,
      tasks,
    });
  } catch (error) {
    return sendError(res, error);
  }
};

// GET SINGLE TASK
export const getTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, isAdmin } = req.user;

    if (!isValidId(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid task ID.",
      });
    }

    const task = await Task.findById(id)
      .populate({
        path: "team",
        select: "name title role email",
      })
      .populate({
        path: "activities.by",
        select: "name",
      });

    if (!task) {
      return res.status(404).json({
        status: false,
        message: "Task not found.",
      });
    }

    // Prevent IDOR: users can only access tasks assigned to them.
    if (
      !isAdmin &&
      !task.team.some((member) => member._id.toString() === userId)
    ) {
      return res.status(403).json({
        status: false,
        message: "You are not authorized to access this task.",
      });
    }

    return res.status(200).json({
      status: true,
      task,
    });
  } catch (error) {
    return sendError(res, error);
  }
};

// CREATE SUBTASK
export const createSubTask = async (req, res) => {
  try {
    const { title, tag, date } = req.body;
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid task ID.",
      });
    }

    if (!title?.trim()) {
      return res.status(400).json({
        status: false,
        message: "Subtask title is required.",
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        status: false,
        message: "Task not found.",
      });
    }

    const subTaskDate = date ? new Date(date) : new Date();

    if (Number.isNaN(subTaskDate.getTime())) {
      return res.status(400).json({
        status: false,
        message: "Invalid subtask date.",
      });
    }

    task.subTasks.push({
      title: title.trim(),
      date: subTaskDate,
      tag,
    });

    await task.save();

    return res.status(201).json({
      status: true,
      message: "SubTask added successfully.",
    });
  } catch (error) {
    return sendError(res, error);
  }
};

// UPDATE TASK
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, date, team, stage, priority, assets } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid task ID.",
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        status: false,
        message: "Task not found.",
      });
    }

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          status: false,
          message: "Task title cannot be empty.",
        });
      }

      task.title = title.trim();
    }

    if (date !== undefined) {
      const updatedDate = new Date(date);

      if (Number.isNaN(updatedDate.getTime())) {
        return res.status(400).json({
          status: false,
          message: "Invalid task date.",
        });
      }

      task.date = updatedDate;
    }

    if (stage !== undefined) {
      const normalizedStage = stage.toLowerCase();

      if (!validStages.includes(normalizedStage)) {
        return res.status(400).json({
          status: false,
          message: "Invalid task stage.",
        });
      }

      task.stage = normalizedStage;
    }

    if (priority !== undefined) {
      const normalizedPriority = priority.toLowerCase();

      if (!validPriorities.includes(normalizedPriority)) {
        return res.status(400).json({
          status: false,
          message: "Invalid task priority.",
        });
      }

      task.priority = normalizedPriority;
    }

    if (team !== undefined) {
      if (
        !Array.isArray(team) ||
        !team.every(isValidId)
      ) {
        return res.status(400).json({
          status: false,
          message: "Invalid team member list.",
        });
      }

      task.team = team;
    }

    if (assets !== undefined) {
      if (!Array.isArray(assets)) {
        return res.status(400).json({
          status: false,
          message: "Assets must be an array.",
        });
      }

      task.assets = assets;
    }

    await task.save();

    return res.status(200).json({
      status: true,
      message: "Task updated successfully.",
      task,
    });
  } catch (error) {
    return sendError(res, error);
  }
};

// TRASH TASK
export const trashTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid task ID.",
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        status: false,
        message: "Task not found.",
      });
    }

    task.isTrashed = true;

    await task.save();

    return res.status(200).json({
      status: true,
      message: "Task trashed successfully.",
    });
  } catch (error) {
    return sendError(res, error);
  }
};

// DELETE / RESTORE TASK
export const deleteRestoreTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { actionType } = req.query;

    if (
      ["delete", "restore"].includes(actionType) &&
      !isValidId(id)
    ) {
      return res.status(400).json({
        status: false,
        message: "Invalid task ID.",
      });
    }

    if (actionType === "delete") {
      const task = await Task.findByIdAndDelete(id);

      if (!task) {
        return res.status(404).json({
          status: false,
          message: "Task not found.",
        });
      }
    } else if (actionType === "deleteAll") {
      await Task.deleteMany({ isTrashed: true });
    } else if (actionType === "restore") {
      const task = await Task.findById(id);

      if (!task) {
        return res.status(404).json({
          status: false,
          message: "Task not found.",
        });
      }

      task.isTrashed = false;

      await task.save();
    } else if (actionType === "restoreAll") {
      await Task.updateMany(
        { isTrashed: true },
        { $set: { isTrashed: false } }
      );
    } else {
      return res.status(400).json({
        status: false,
        message: "Invalid action type.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Operation performed successfully.",
    });
  } catch (error) {
    return sendError(res, error);
  }
};