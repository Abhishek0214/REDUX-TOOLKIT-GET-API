import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../slice/stateSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});