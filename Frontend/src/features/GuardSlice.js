import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../config/api";

const BASE_URL = "/guard";

// Helper to get role header from Redux state
const getRoleHeader = (getState) => {
  const role = getState().auth.role || "resident"; // fallback to resident
  return { "X-User-Type": role };
};

// ---------- Create Guard Profile ----------
export const createGuardProfile = createAsyncThunk(
  "guard/createGuardProfile",
  async (formData, { rejectWithValue, getState }) => {
    try {
      const res = await api.post(`${BASE_URL}/joinSociety`, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
          ...getRoleHeader(getState),
        },
      });

      return res.data.guard;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to join society"
      );
    }
  }
);

// ---------- Get Resident Directory ----------
export const getResidentDirectory = createAsyncThunk(
  "guard/getResidentDirectory",
  async (_, { rejectWithValue, getState }) => {
    try {
      const response = await api.get(`${BASE_URL}/getResidents`, {
        withCredentials: true,
        headers: getRoleHeader(getState),
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch resident directory"
      );
    }
  }
);

// ---------- Check In Visitor ----------
export const checkInVisitor = createAsyncThunk(
  "guard/checkInVisitor",
  async (visitorData, { rejectWithValue, getState }) => {
    try {
      const response = await api.put(
        `${BASE_URL}/checkInVisitor`,
        visitorData,
        {
          withCredentials: true,
          headers: getRoleHeader(getState),
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to check in visitor"
      );
    }
  }
);

const initialState = {
  profile: null,
  residents: [],
  visitor: null,
  loading: false,
  error: null,
};

const guardProfileSlice = createSlice({
  name: "guard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // --- createGuardProfile ---
      .addCase(createGuardProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createGuardProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(createGuardProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // --- getResidentDirectory ---
      .addCase(getResidentDirectory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getResidentDirectory.fulfilled, (state, action) => {
        state.loading = false;

        state.residents = action.payload.residents;
      })
      .addCase(getResidentDirectory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // --- checkInVisitor ---
      .addCase(checkInVisitor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checkInVisitor.fulfilled, (state, action) => {
        state.loading = false;
        state.visitor = action.payload.visitor;
      })
      .addCase(checkInVisitor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default guardProfileSlice.reducer;
