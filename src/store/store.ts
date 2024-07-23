import { configureStore } from "@reduxjs/toolkit";
import pageAnimationEffect from "./app-fucntions/pageAnimation";

export const mindwalksStore = () => {
  return configureStore({
    reducer: {
      // app functions
      pageAnimation: pageAnimationEffect,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof mindwalksStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
