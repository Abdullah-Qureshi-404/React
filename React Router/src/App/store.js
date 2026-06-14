import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "../Feature/tasks/taskSlice";

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
});
