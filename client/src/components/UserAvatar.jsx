import { Menu, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";
import { FaUser, FaUserLock } from "react-icons/fa";
import { MdLogout } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { logout } from "../redux/slices/authSlice";

const getInitials = (name) => {
  if (!name) return "U";

  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

const UserAvatar = () => {
  const [open, setOpen] = useState(false);
  const [openPassword, setOpenPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Logout Handler
  const logoutHandler = async () => {
    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/user/logout",
        {
          method: "POST",
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.status) {
        throw new Error(result.message || "Logout failed.");
      }

      dispatch(logout());

      toast.success("Logged out successfully!");

      navigate("/log-in", { replace: true });

    } catch (error) {
      toast.error(error.message || "Logout failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Menu as="div" className="relative inline-block text-left">

        {/* Avatar */}
        <div>
          <Menu.Button className="w-10 h-10 2xl:w-12 2xl:h-12 flex items-center justify-center rounded-full bg-blue-600">
            <span className="text-white font-semibold">
              {getInitials(user?.name)}
            </span>
          </Menu.Button>
        </div>

        {/* Dropdown */}
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Menu.Items className="absolute right-0 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none">

            <div className="p-4">

              {/* Profile */}
              <Menu.Item>
                {() => (
                  <button
                    onClick={() => setOpen(true)}
                    className="text-gray-700 group flex w-full items-center rounded-md px-2 py-2 text-base"
                  >
                    <FaUser className="mr-2" aria-hidden="true" />
                    Profile
                  </button>
                )}
              </Menu.Item>

              {/* Change Password */}
              <Menu.Item>
                {() => (
                  <button
                    onClick={() => setOpenPassword(true)}
                    className="text-gray-700 group flex w-full items-center rounded-md px-2 py-2 text-base"
                  >
                    <FaUserLock className="mr-2" aria-hidden="true" />
                    Change Password
                  </button>
                )}
              </Menu.Item>

              {/* Logout */}
              <Menu.Item>
                {() => (
                  <button
                    onClick={logoutHandler}
                    disabled={loading}
                    className="text-red-600 group flex w-full items-center rounded-md px-2 py-2 text-base disabled:opacity-50"
                  >
                    <MdLogout className="mr-2" aria-hidden="true" />
                    {loading ? "Logging out..." : "Logout"}
                  </button>
                )}
              </Menu.Item>

            </div>
          </Menu.Items>
        </Transition>
      </Menu>
    </div>
  );
};

export default UserAvatar;