import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/AuthSlice";
import userSlice from "../features/userSlice";
import societySlice from "../features/societySlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userSlice,
    society: societySlice,
  },
});
