import { configureStore } from "@reduxjs/toolkit";
import dronesReducer from "./features/drones/dronesSlice";

export const store = configureStore({
  reducer: {
    drones: dronesReducer,
  },
});

// Types for use in app
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
