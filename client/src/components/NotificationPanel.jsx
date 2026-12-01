import { Popover, Transition } from "@headlessui/react";
import moment from "moment";
import { Fragment } from "react";
import { BiSolidMessageRounded } from "react-icons/bi";
import { HiBellAlert } from "react-icons/hi2";
import { IoIosNotificationsOutline } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import {
  useGetNotificationsQuery,
  useMarkNotiAsReadMutation,
} from "../redux/slices/apiSlice";

const ICONS = {
  alert: (
    <HiBellAlert className="h-5 w-5 text-gray-600 group-hover:text-indigo-600" />
  ),

  message: (
    <BiSolidMessageRounded className="h-5 w-5 text-gray-600 group-hover:text-indigo-600" />
  ),
};

const NotificationPanel = () => {
  const navigate = useNavigate();

  const {
    data: notifications = [],
    isLoading,
    isError,
  } = useGetNotificationsQuery();

  const [markAsRead, { isLoading: isMarkingRead }] =
    useMarkNotiAsReadMutation();

  // Mark notifications as read
  const readHandler = async (type, id = "") => {
    try {
      await markAsRead({
        isReadType: type,
        id,
      }).unwrap();

      toast.success(
        type === "all"
          ? "All notifications marked as read."
          : "Notification marked as read."
      );
    } catch (error) {
      toast.error(error?.data?.message || "Unable to update notification.");
    }
  };

  // View notification
  const viewHandler = async (item, close) => {
    try {
      await markAsRead({
        isReadType: "one",
        id: item._id,
      }).unwrap();

      close();

      if (item.task?._id) {
        navigate(`/task/${item.task._id}`);
      }
    } catch (error) {
      toast.error(error?.data?.message || "Unable to open notification.");
    }
  };

  return (
    <Popover className="relative">

      {/* Notification Icon */}
      <Popover.Button className="inline-flex items-center outline-none">
        <div className="w-8 h-8 flex items-center justify-center text-gray-800 relative">

          <IoIosNotificationsOutline className="text-2xl" />

          {notifications.length > 0 && (
            <span className="absolute text-center top-0 right-1 text-sm text-white font-semibold w-4 h-4 rounded-full bg-red-600">
              {notifications.length}
            </span>
          )}

        </div>
      </Popover.Button>

      {/* Notification Dropdown */}
      <Transition
        as={Fragment}
        enter="transition ease-out duration-200"
        enterFrom="opacity-0 translate-y-1"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in duration-150"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-1"
      >
        <Popover.Panel className="absolute -right-16 md:-right-2 z-10 mt-5 flex w-screen max-w-max px-4">

          {({ close }) => (

            <div className="w-screen max-w-md flex-auto overflow-hidden rounded-3xl bg-white text-sm leading-6 shadow-lg ring-1 ring-gray-900/5">

              <div className="p-4">

                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-gray-800 text-lg">
                    Notifications
                  </h3>

                  {notifications.length > 0 && (
                    <button
                      onClick={() => readHandler("all")}
                      disabled={isMarkingRead}
                      className="text-blue-600 text-xs font-semibold hover:underline disabled:opacity-50"
                    >
                      Mark All Read
                    </button>
                  )}
                </div>

                {/* Loading */}
                {isLoading && (
                  <p className="text-center text-gray-500 py-6">
                    Loading notifications...
                  </p>
                )}

                {/* Error */}
                {isError && (
                  <p className="text-center text-red-500 py-6">
                    Unable to load notifications.
                  </p>
                )}

                {/* Empty State */}
                {!isLoading && !isError && notifications.length === 0 && (
                  <p className="text-center text-gray-500 py-8">
                    No new notifications!
                  </p>
                )}

                {/* Notification List */}
                {!isLoading && !isError && notifications
                  .slice(0, 5)
                  .map((item) => (

                    <div
                      key={item._id}
                      className="group relative flex gap-x-4 rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
                      onClick={() => viewHandler(item, close)}
                    >

                      <div className="mt-1 h-8 w-8 flex items-center justify-center rounded-lg bg-gray-200 group-hover:bg-white">

                        {ICONS[item.notiType] || ICONS.alert}

                      </div>

                      <div className="flex-1">

                        <div className="flex items-center gap-3 font-semibold text-gray-900 capitalize">

                          <p>{item.notiType}</p>

                          <span className="text-xs font-normal lowercase text-gray-500">
                            {moment(item.createdAt).fromNow()}
                          </span>

                        </div>

                        <p className="line-clamp-2 mt-1 text-gray-600">
                          {item.text}
                        </p>

                        {item.task?.title && (
                          <p className="mt-1 text-xs text-blue-600">
                            Task: {item.task.title}
                          </p>
                        )}

                      </div>

                    </div>

                  ))}

              </div>

              <div className="border-t bg-gray-50 p-3 text-center">

                <button
                  onClick={close}
                  className="font-semibold text-blue-600 hover:text-blue-800"
                >
                  Close
                </button>

              </div>

            </div>

          )}

        </Popover.Panel>
      </Transition>

    </Popover>
  );
};

export default NotificationPanel;