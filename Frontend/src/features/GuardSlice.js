import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../config/api";

const BASE_URL = "/guard";

export const createGuardProfile = createAsyncThunk(
  "guard/createGuardProfile",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await api.post(`${BASE_URL}/joinSociety`, formData, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });
      return res.data.guard;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to joinSociety"
      );
    }
  }
);

const initialState = {
  profile: null,
  loading: false,
  error: null,
};

const guardProfileSlice = createSlice({
  name: "guard",
  initialState,
  reducers: {},
});

export const {
  getProfileStart,
  getProfileSuccess,
  getProfileFailure,
  updateProfileStart,
  updateProfileSuccess,
  updateProfileFailure,
} = guardProfileSlice.actions;

export default guardProfileSlice.reducer;
