import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_URL = "http://localhost:5000/api";

const baseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  credentials: "include",
});

export const apiSlice = createApi({
  baseQuery,

  tagTypes: ["Task", "User", "Notification"],

  endpoints: (builder) => ({
    // Fetch notifications
    getNotifications: builder.query({
      query: () => "/user/notifications",
      transformResponse: (response) => response.notifications || [],
      providesTags: ["Notification"],
    }),

    // Mark notification as read
    markNotiAsRead: builder.mutation({
      query: ({ isReadType, id }) => ({
        url: `/user/read-noti?isReadType=${isReadType}${id ? `&id=${id}` : ""}`,
        method: "PUT",
      }),
      invalidatesTags: ["Notification"],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useMarkNotiAsReadMutation,
} = apiSlice;