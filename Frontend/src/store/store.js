import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "../features/AuthSlice";
import { societyAdminReducer } from "../features/SocietyAdminSlice";
import { guardReducer } from "../features/GuardSlice";
import { residentReducer } from "../features/ResidentSlice";
import { societyReducer } from "../features/SocietySlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    society: societyReducer,
    societyAdmin: societyAdminReducer,
    guard: guardReducer,
    resident: residentReducer,
  },
});
