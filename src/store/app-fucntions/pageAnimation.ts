import { createSlice } from "@reduxjs/toolkit";

export const pageAnimationEffect = createSlice({
  name: "page animation checker",
  initialState: {
    value: {
      animation_done: false,
    },
  },
  reducers: {
    disableAnimation: (state) => {
      state.value.animation_done = !state.value.animation_done;
    },
  },
});

export const { disableAnimation } = pageAnimationEffect.actions;

export default pageAnimationEffect.reducer;
