import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profile: null,
  loading: false,
  error: null,
};

const residentProfileSlice = createSlice({
  name: "residentProfile",
  initialState,
  reducers: {
    getProfileStart(state) {
      state.loading = true;
      state.error = null;
    },
    getProfileSuccess(state, action) {
      state.loading = false;
      state.profile = action.payload;
    },
    getProfileFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    updateProfileStart(state) {
      state.loading = true;
      state.error = null;
    },
    updateProfileSuccess(state, action) {
      state.loading = false;
      state.profile = action.payload;
    },
    updateProfileFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  getProfileStart,
  getProfileSuccess,
  getProfileFailure,
  updateProfileStart,
  updateProfileSuccess,
  updateProfileFailure,
} = residentProfileSlice.actions;

export default residentProfileSlice.reducer;
