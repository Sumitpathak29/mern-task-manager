import mongoose, { Schema } from "mongoose";

const subTaskSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  tag: {
    type: String,
    trim: true,
  },
});

const activitySchema = new Schema({
  type: {
    type: String,
    default: "assigned",
    enum: [
      "assigned",
      "started",
      "in progress",
      "bug",
      "completed",
      "commented",
    ],
  },
  activity: {
    type: String,
    trim: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  by: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

const taskSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
    },

    date: {
      type: Date,
      default: Date.now,
    },

    priority: {
      type: String,
      default: "normal",
      enum: ["high", "medium", "normal", "low"],
    },

    stage: {
      type: String,
      default: "todo",
      enum: ["todo", "in progress", "completed"],
    },

    activities: [activitySchema],

    subTasks: [subTaskSchema],

    assets: [
      {
        type: String,
        trim: true,
      },
    ],

    team: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    isTrashed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Task = mongoose.model("Task", taskSchema);

export default Task;