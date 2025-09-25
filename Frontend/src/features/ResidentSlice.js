import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../config/api";
const BASE_URL = "/resident";

// ====== Async Thunks ======

export const createResidentProfile = createAsyncThunk(
  "resident/createResidentProfile",
  async (formData, { rejectWithValue }) => {
    try {
      console.log("create Resident Profile");

      const res = await api.post(`${BASE_URL}/join`, formData, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });
      console.log("create Resident Profile success");
      return res.data.resident;
    } catch (err) {
      console.log(
        "create Resident Profile error:",
        err.response?.data?.message
      );
      return rejectWithValue(err.response?.data?.message || "Join failed");
    }
  }
);

const initialState = {
  profile: null,
  loading: false,
  error: null,
};

const residentProfileSlice = createSlice({
  name: "resident",
  initialState,
  reducers: {
    // Clear error when user starts typing or retries
    clearError: (state) => {
      state.error = null;
    },
    // Reset state if needed
    resetProfile: (state) => {
      state.profile = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Handle createResidentProfile pending
      .addCase(createResidentProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle createResidentProfile fulfilled
      .addCase(createResidentProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
        state.error = null;
      })
      // Handle createResidentProfile rejected
      .addCase(createResidentProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.profile = null;
      });
  },
});

export const { clearError, resetProfile } = residentProfileSlice.actions;
export default residentProfileSlice.reducer;
