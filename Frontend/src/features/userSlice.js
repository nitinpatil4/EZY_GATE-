import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Always include cookies in API calls
axios.defaults.withCredentials = true;

export const fetchUserProfile = createAsyncThunk(
  "user/fetchUserProfile",
  async (role, { rejectWithValue }) => {
    try {
      const res = await axios.get(`/api/${role}/profile`);
      return res.data; // This should return role-specific profile
    } catch (err) {
      return rejectWithValue("Failed to load user profile");
    }
  }
);

export const updateUserProfile = createAsyncThunk(
  "user/updateUserProfile",
  async ({ role, data }, { rejectWithValue }) => {
    try {
      const res = await axios.put(`/api/${role}/profile`, data);
      return res.data;
    } catch (err) {
      return rejectWithValue("Update failed");
    }
  }
);

// ===== Initial State =====
const initialState = {
  profile: null,
  isLoading: false,
  isError: false,
  errorMessage: "",
};

// ===== Slice =====
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearUserProfile: (state) => {
      state.profile = null;
      state.isLoading = false;
      state.isError = false;
      state.errorMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })

      .addCase(updateUserProfile.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload;
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      });
  },
});

// ===== Exports =====
export const { clearUserProfile } = userSlice.actions;
export default userSlice.reducer;
