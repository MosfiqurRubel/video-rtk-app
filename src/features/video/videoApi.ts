import { apiSlice } from "@/features/api/apiSlice";

export const videoApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // endpoints here
    getVideos: builder.query({
      query: () => "/videos",
    }),
    getSingleVideo: builder.query({
      query: (videoId) => `/videos/${videoId}`,
    }),
  }),
});

export const { useGetVideosQuery, useGetSingleVideoQuery } = videoApi; // Export hooks for usage in functional components
