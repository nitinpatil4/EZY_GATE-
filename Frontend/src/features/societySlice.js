import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../config/api";

const BASE_URL = "/society-admin";

// Helper to get role header (if needed)
const getRoleHeader = (getState) => {
  const role = getState()?.auth?.role || "society-admin"; // fallback
  return { "X-User-Type": role };
};

// Admin APIs
export const fetchSocietyByCode = createAsyncThunk(
  "society/fetchSocietyByCode",
  async (code, { rejectWithValue, getState }) => {
    try {
      const res = await api.get(`${BASE_URL}/societies/${code}`, {
        withCredentials: true,
        headers: getRoleHeader(getState),
      });
      return res.data; // society object
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Invalid society code"
      );
    }
  }
);

export const fetchAllSocieties = createAsyncThunk(
  "society/fetchAllSocieties",
  async (_, { rejectWithValue, getState }) => {
    try {
      const res = await api.get(`${BASE_URL}/societies`, {
        withCredentials: true,
        headers: getRoleHeader(getState),
      });
      return res.data; // array of societies
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to load societies"
      );
    }
  }
);

// ===== Initial State =====
const initialState = {
  allSocieties: [],
  selectedSociety: null,
  createdSociety: null,
  isLoading: false,
  isError: false,
  errorMessage: "",
};

// ===== Slice =====
const societySlice = createSlice({
  name: "society",
  initialState,
  reducers: {
    clearSelectedSociety: (state) => {
      state.selectedSociety = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // FETCH BY CODE
      .addCase(fetchSocietyByCode.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(fetchSocietyByCode.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedSociety = action.payload;
      })
      .addCase(fetchSocietyByCode.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })

      // FETCH ALL
      .addCase(fetchAllSocieties.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(fetchAllSocieties.fulfilled, (state, action) => {
        state.isLoading = false;
        state.allSocieties = action.payload;
      })
      .addCase(fetchAllSocieties.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      });
  },
});

// ===== Exports =====
export const { clearSelectedSociety } = societySlice.actions;
export default societySlice.reducer;
