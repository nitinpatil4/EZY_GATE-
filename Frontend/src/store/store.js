import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/AuthSlice";
import societyReducer from "../features/SocietySlice";
import societyAdminProfileReducer from "../features/SocietyAdminSlice";
import guardProfileReducer from "../features/GuardSlice";
import residentProfileReducer from "../features/ResidentSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    society: societyReducer,
    societyAdmin: societyAdminProfileReducer,
    guard: guardProfileReducer,
    resident: residentProfileReducer,
  },
});
