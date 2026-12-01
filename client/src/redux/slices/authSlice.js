import { createSlice } from "@reduxjs/toolkit";

// Safely retrieve user information from localStorage
const getUserFromStorage = () => {
  try {
    const userInfo = localStorage.getItem("userInfo");
    return userInfo ? JSON.parse(userInfo) : null;
  } catch (error) {
    localStorage.removeItem("userInfo");
    return null;
  }
};

const initialState = {
  user: getUserFromStorage(),
  isSidebarOpen: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    // Store authenticated user
    setCredentials: (state, action) => {
      state.user = action.payload;
      localStorage.setItem(
        "userInfo",
        JSON.stringify(action.payload)
      );
    },

    // Clear authenticated user
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("userInfo");
    },

    // Toggle mobile sidebar
    setOpenSidebar: (state, action) => {
      state.isSidebarOpen = action.payload;
    },
  },
});

export const {
  setCredentials,
  logout,
  setOpenSidebar,
} = authSlice.actions;

export default authSlice.reducer;