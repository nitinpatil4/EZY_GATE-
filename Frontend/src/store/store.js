import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/AuthSlice";
import societyReducer from "../features/SocietySlice";
import { societyAdminReducer } from "../features/SocietyAdminSlice";
import guardProfileReducer from "../features/GuardSlice";
import residentProfileReducer from "../features/ResidentSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    society: societyReducer,
    societyAdmin: societyAdminReducer,
    guard: guardProfileReducer,
    resident: residentProfileReducer,
  },
});
