import taskReducer from "./api/taskSlice";
import { configureStore } from "@reduxjs/toolkit";
export const store = configureStore({
    reducer:{
        task: taskReducer,
    },
})