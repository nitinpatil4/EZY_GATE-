import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/AuthSlice";
import societySlice from "../features/SocietySlice";
import societyAdminProfileReducer from "../features/SocietyAdminProfile";
import guardProfileReducer from "../features/GuardProfile";
import residentProfileReducer from "../features/ResidentProfile";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    society: societySlice,
    societyAdminProfile: societyAdminProfileReducer,
    guardProfile: guardProfileReducer,
    residentProfile: residentProfileReducer,
  },
});
