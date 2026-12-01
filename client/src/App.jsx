import React, { Fragment, useRef } from "react";

import {
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Users from "./pages/Users";
import Trash from "./pages/Trash";
import TaskDetails from "./pages/TaskDetails";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import { IoClose } from "react-icons/io5";

import { Toaster } from "sonner";
import { Transition } from "@headlessui/react";
import clsx from "clsx";

import { setOpenSidebar } from "./redux/slices/authSlice";


// =============================
// Protected Layout
// =============================

function Layout() {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  return user ? (
    <div className="w-full h-screen flex flex-col md:flex-row">

      {/* Desktop Sidebar */}
      <div className="w-1/5 h-screen bg-white sticky top-0 hidden md:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <Navbar />

        <div className="p-4 2xl:px-10">
          <Outlet />
        </div>
      </div>

    </div>
  ) : (
    <Navigate
      to="/log-in"
      state={{ from: location }}
      replace
    />
  );
}


// =============================
// Mobile Sidebar
// =============================

const MobileSidebar = () => {
  const { isSidebarOpen } = useSelector((state) => state.auth);

  const mobileMenuRef = useRef(null);

  const dispatch = useDispatch();

  const closeSidebar = () => {
    dispatch(setOpenSidebar(false));
  };

  return (
    <>
      <Transition
        show={isSidebarOpen}
        as={Fragment}
        enter="transition-opacity duration-700"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="transition-opacity duration-700"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <div
          ref={mobileMenuRef}
          className={clsx(
            "md:hidden fixed inset-0 z-50 w-full h-full bg-black/40 transition-all duration-700 transform",
            isSidebarOpen
              ? "translate-x-0"
              : "translate-x-full"
          )}
        >

          {/* Mobile Sidebar White Panel */}
          <div className="bg-white w-2/4 h-full">

            {/* Close Button */}
            <div className="w-full flex justify-end px-5 mt-5">
              <button
                onClick={closeSidebar}
                className="flex justify-end items-end"
              >
                <IoClose size={25} />
              </button>
            </div>

            {/* Sidebar */}
            <div className="-mt-10">
              <Sidebar />
            </div>

          </div>
        </div>
      </Transition>
    </>
  );
};


// =============================
// Main App
// =============================

function App() {
  return (
    <main className="w-full min-h-screen bg-[#f3f4f6]">

      <Routes>

        {/* Protected Routes */}
        <Route element={<Layout />}>

          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/tasks"
            element={<Tasks />}
          />

          <Route
            path="/completed/status"
            element={<Tasks />}
          />

          <Route
            path="/in-progress/status"
            element={<Tasks />}
          />

          <Route
            path="/todo/status"
            element={<Tasks />}
          />

          <Route
            path="/team"
            element={<Users />}
          />

          <Route
            path="/trashed"
            element={<Trash />}
          />

          <Route
            path="/task/:id"
            element={<TaskDetails />}
          />

        </Route>

        {/* Login Route */}
        <Route
          path="/log-in"
          element={<Login />}
        />

      </Routes>

      <Toaster richColors />

    </main>
  );
}

export default App;