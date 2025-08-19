import { createSlice } from "@reduxjs/toolkit";
import videos from "../data/videos";

const videoSlice = createSlice({
  name: "videos",
  initialState: videos,
  reducers: {
    like: (state, action) => {
      const video = state.find(v => v.id === action.payload);
      if (video) video.likes += 1;
    },
    dislike: (state, action) => {
      const video = state.find(v => v.id === action.payload);
      if (video) video.dislikes += 1;
    },
  },
});

export const { like, dislike } = videoSlice.actions;
export default videoSlice.reducer;
