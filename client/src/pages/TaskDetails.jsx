import clsx from "clsx";
import moment from "moment";
import React, { useState } from "react";

import {
  FaBug,
  FaTasks,
  FaThumbsUp,
  FaUser,
} from "react-icons/fa";

import { GrInProgress } from "react-icons/gr";

import {
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdKeyboardDoubleArrowUp,
  MdOutlineDoneAll,
  MdOutlineMessage,
  MdTaskAlt,
} from "react-icons/md";

import { RxActivityLog } from "react-icons/rx";

import { useParams } from "react-router-dom";
import { toast } from "sonner";

import { tasks } from "../assets/data";

import Tabs from "../components/Tabs";
import Loading from "../components/Loader";
import Button from "../components/Button";

import {
  PRIOTITYSTYELS,
  TASK_TYPE,
  getInitials,
} from "../utils";

// --------------------------------------------------
// Assets
// --------------------------------------------------

const assets = [
  "https://images.pexels.com/photos/2418664/pexels-photo-2418664.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",

  "https://images.pexels.com/photos/8797307/pexels-photo-8797307.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",

  "https://images.pexels.com/photos/2534523/pexels-photo-2534523.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",

  "https://images.pexels.com/photos/804049/pexels-photo-804049.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
];

// --------------------------------------------------
// Priority Icons
// --------------------------------------------------

const ICONS = {
  high: <MdKeyboardDoubleArrowUp />,
  medium: <MdKeyboardArrowUp />,
  low: <MdKeyboardArrowDown />,
};

// --------------------------------------------------
// Priority Background Colors
// --------------------------------------------------

const bgColor = {
  high: "bg-red-200",
  medium: "bg-yellow-200",
  low: "bg-blue-200",
};

// --------------------------------------------------
// Tabs
// --------------------------------------------------

const TABS = [
  {
    title: "Task Detail",
    icon: <FaTasks />,
  },
  {
    title: "Activities/Timeline",
    icon: <RxActivityLog />,
  },
];

// --------------------------------------------------
// Activity Icons
// --------------------------------------------------

const TASKTYPEICON = {
  commented: (
    <div className="w-10 h-10 rounded-full bg-gray-500 flex items-center justify-center text-white">
      <MdOutlineMessage />
    </div>
  ),

  started: (
    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
      <FaThumbsUp size={20} />
    </div>
  ),

  assigned: (
    <div className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-500 text-white">
      <FaUser size={14} />
    </div>
  ),

  bug: (
    <div className="text-red-600">
      <FaBug size={24} />
    </div>
  ),

  completed: (
    <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white">
      <MdOutlineDoneAll size={24} />
    </div>
  ),

  "in progress": (
    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-violet-600 text-white">
      <GrInProgress size={16} />
    </div>
  ),
};

// --------------------------------------------------
// Activity Types
// --------------------------------------------------

const act_types = [
  "Started",
  "Completed",
  "In Progress",
  "Commented",
  "Bug",
  "Assigned",
];

// --------------------------------------------------
// Task Details
// --------------------------------------------------

const TaskDetails = () => {
  const { id } = useParams();

  const [selected, setSelected] = useState(0);

  // Temporary local data
  // Later this should come from your backend/API using id.
  const task = tasks[3];

  return (
    <div className="w-full flex flex-col gap-3 mb-4 overflow-y-hidden">

      {/* Task Title */}

      <h1 className="text-2xl text-gray-600 font-bold">
        {task?.title}
      </h1>

      <Tabs
        tabs={TABS}
        setSelected={setSelected}
      >

        {/* ========================================= */}
        {/* TASK DETAILS TAB */}
        {/* ========================================= */}

        {selected === 0 ? (
          <div className="w-full flex flex-col md:flex-row gap-5 2xl:gap-8 bg-white shadow-md p-8 overflow-y-auto">

            {/* ===================================== */}
            {/* LEFT SIDE */}
            {/* ===================================== */}

            <div className="w-full md:w-1/2 space-y-8">

              {/* Priority + Status */}

              <div className="flex items-center gap-5 flex-wrap">

                {/* Priority */}

                <div
                  className={clsx(
                    "flex gap-1 items-center text-base font-semibold px-3 py-1 rounded-full",
                    PRIOTITYSTYELS[task?.priority],
                    bgColor[task?.priority]
                  )}
                >
                  <span className="text-lg">
                    {ICONS[task?.priority]}
                  </span>

                  <span className="uppercase">
                    {task?.priority} Priority
                  </span>
                </div>

                {/* Status */}

                <div className="flex items-center gap-2">

                  <div
                    className={clsx(
                      "w-4 h-4 rounded-full",
                      TASK_TYPE[task?.stage]
                    )}
                  />

                  <span className="text-black uppercase">
                    {task?.stage}
                  </span>

                </div>

              </div>

              {/* Created Date */}

              <p className="text-gray-500">
                Created At:{" "}
                {task?.date
                  ? new Date(task.date).toDateString()
                  : "N/A"}
              </p>

              {/* Assets + Subtasks */}

              <div className="flex items-center gap-8 p-4 border-y border-gray-200">

                <div className="space-x-2">
                  <span className="font-semibold">
                    Assets:
                  </span>

                  <span>
                    {task?.assets?.length || 0}
                  </span>
                </div>

                <span className="text-gray-400">
                  |
                </span>

                <div className="space-x-2">
                  <span className="font-semibold">
                    Sub-Task:
                  </span>

                  <span>
                    {task?.subTasks?.length || 0}
                  </span>
                </div>

              </div>

              {/* ===================================== */}
              {/* TASK TEAM */}
              {/* ===================================== */}

              <div className="space-y-4 py-6">

                <p className="text-gray-600 font-semibold text-sm">
                  TASK TEAM
                </p>

                <div className="space-y-3">

                  {task?.team?.map((m, index) => (
                    <div
                      key={index}
                      className="flex gap-4 py-2 items-center border-t border-gray-200"
                    >

                      {/* Avatar */}

                      <div className="w-10 h-10 rounded-full text-white flex items-center justify-center text-sm bg-blue-600">

                        <span className="text-center">
                          {getInitials(m?.name)}
                        </span>

                      </div>

                      {/* User Information */}

                      <div>

                        <p className="text-lg font-semibold">
                          {m?.name}
                        </p>

                        <span className="text-gray-500">
                          {m?.title}
                        </span>

                      </div>

                    </div>
                  ))}

                </div>

              </div>

              {/* ===================================== */}
              {/* SUB TASKS */}
              {/* ===================================== */}

              <div className="space-y-4 py-6">

                <p className="text-gray-500 font-semibold text-sm">
                  SUB-TASKS
                </p>

                <div className="space-y-8">

                  {task?.subTasks?.length > 0 ? (

                    task.subTasks.map((el, index) => (

                      <div
                        key={index}
                        className="flex gap-3"
                      >

                        {/* Icon */}

                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-violet-100">

                          <MdTaskAlt
                            className="text-violet-600"
                            size={26}
                          />

                        </div>

                        {/* Subtask Details */}

                        <div className="space-y-1">

                          <div className="flex gap-2 items-center flex-wrap">

                            <span className="text-sm text-gray-500">
                              {el?.date
                                ? new Date(
                                    el.date
                                  ).toDateString()
                                : "No date"}
                            </span>

                            <span className="px-2 py-0.5 text-center text-sm rounded-full bg-violet-100 text-violet-700 font-semibold">
                              {el?.tag}
                            </span>

                          </div>

                          <p className="text-gray-700">
                            {el?.title}
                          </p>

                        </div>

                      </div>

                    ))

                  ) : (

                    <p className="text-gray-500">
                      No Sub-Tasks
                    </p>

                  )}

                </div>

              </div>

            </div>

            {/* ===================================== */}
            {/* RIGHT SIDE - ASSETS */}
            {/* ===================================== */}

            <div className="w-full md:w-1/2 space-y-8">

              <p className="text-lg font-semibold">
                ASSETS
              </p>

              <div className="w-full grid grid-cols-2 gap-4">

                {(task?.assets?.length
                  ? task.assets
                  : assets
                ).map((el, index) => (

                  <img
                    key={index}
                    src={el}
                    alt={task?.title || "Task asset"}
                    className="w-full rounded h-28 md:h-36 2xl:h-52 cursor-pointer transition-all duration-700 hover:scale-125 hover:z-50 object-cover"
                  />

                ))}

              </div>

            </div>

          </div>

        ) : (

          /* ========================================= */
          /* ACTIVITY TAB */
          /* ========================================= */

          <Activities
            activity={task?.activities}
            id={id}
          />

        )}

      </Tabs>

    </div>
  );
};

// ==================================================
// ACTIVITIES COMPONENT
// ==================================================

const Activities = ({ activity = [], id }) => {

  const [selected, setSelected] = useState(
    act_types[0]
  );

  const [text, setText] = useState("");

  const isLoading = false;

  const handleSubmit = async () => {

    if (!text.trim()) {
      toast.error("Please enter an activity.");
      return;
    }

    console.log("Task ID:", id);
    console.log("Activity Type:", selected);
    console.log("Activity:", text);

    toast.success("Activity submitted!");

    setText("");
  };

  // ==================================================
  // Activity Card
  // ==================================================

  const Card = ({ item }) => {

    const activityType =
      item?.type?.toLowerCase();

    return (
      <div className="flex space-x-4">

        {/* Timeline Icon */}

        <div className="flex flex-col items-center flex-shrink-0">

          <div className="w-10 h-10 flex items-center justify-center">

            {TASKTYPEICON[activityType] || (
              <div className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center text-white">
                <RxActivityLog />
              </div>
            )}

          </div>

          <div className="w-full flex items-center">

            <div className="w-0.5 bg-gray-300 h-full" />

          </div>

        </div>

        {/* Activity Content */}

        <div className="flex flex-col gap-y-1 mb-8">

          <p className="font-semibold">
            {item?.by?.name || "Unknown User"}
          </p>

          <div className="text-gray-500 space-x-3">

            <span className="capitalize">
              {item?.type}
            </span>

            <span className="text-sm">
              {item?.date
                ? moment(item.date).fromNow()
                : ""}
            </span>

          </div>

          <div className="text-gray-700">
            {item?.activity}
          </div>

        </div>

      </div>
    );
  };

  return (
    <div className="w-full flex flex-col md:flex-row gap-10 2xl:gap-20 min-h-screen px-5 md:px-10 py-8 bg-white shadow rounded-md justify-between overflow-y-auto">

      {/* ========================================== */}
      {/* ACTIVITY LIST */}
      {/* ========================================== */}

      <div className="w-full md:w-1/2">

        <h4 className="text-gray-600 font-semibold text-lg mb-5">
          Activities
        </h4>

        <div className="w-full">

          {activity.length > 0 ? (

            activity.map((el, index) => (

              <Card
                key={index}
                item={el}
              />

            ))

          ) : (

            <p className="text-gray-500">
              No activities yet.
            </p>

          )}

        </div>

      </div>

      {/* ========================================== */}
      {/* ADD ACTIVITY */}
      {/* ========================================== */}

      <div className="w-full md:w-1/3">

        <h4 className="text-gray-600 font-semibold text-lg mb-5">
          Add Activity
        </h4>

        <div className="w-full flex flex-wrap gap-5">

          {/* Activity Types */}

          {act_types.map((item) => (

            <div
              key={item}
              className="flex gap-2 items-center"
            >

              <input
                type="radio"
                name="activityType"
                className="w-4 h-4"
                checked={selected === item}
                onChange={() => setSelected(item)}
              />

              <p>
                {item}
              </p>

            </div>

          ))}

          {/* Textarea */}

          <textarea
            rows={10}
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
            placeholder="Type ......"
            className="bg-white w-full mt-10 border border-gray-300 outline-none p-4 rounded-md focus:ring-2 ring-blue-500"
          />

          {/* Submit */}

          {isLoading ? (

            <Loading />

          ) : (

            <Button
              type="button"
              label="Submit"
              onClick={handleSubmit}
              className="bg-blue-600 text-white rounded"
            />

          )}

        </div>

      </div>

    </div>
  );
};

export default TaskDetails;