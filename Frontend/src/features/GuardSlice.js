import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../config/api";

const BASE_URL = "/guard";

// ---------- Create Guard Profile ----------

export const getSocieties = createAsyncThunk(
  "guard/getSocieties",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/getSocieties`, {
        withCredentials: true,
        headers: { "X-User-Type": "guard" },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch societies"
      );
    }
  }
);

export const createGuardProfile = createAsyncThunk(
  "guard/createGuardProfile",
  async (formData, { rejectWithValue, getState }) => {
    try {
      const res = await api.post(`${BASE_URL}/joinSociety`, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
          "X-User-Type": "guard",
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

export const getGuardProfile = createAsyncThunk(
  "guard/getGuardProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/getGuardProfile`, {
        withCredentials: true,
        headers: { "X-User-Type": "guard" },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch guard profile"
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
        headers: { "X-User-Type": "guard" },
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
          headers: { "X-User-Type": "guard" },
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
// ---------- Check Out Visitor ----------
export const checkOutVisitor = createAsyncThunk(
  "guard/checkOutVisitor",
  async (visitorId, { rejectWithValue }) => {
    try {
      const response = await api.put(
        `${BASE_URL}/checkOutVisitor/${visitorId}`,
        {},
        {
          withCredentials: true,
          headers: { "X-User-Type": "guard" },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to check out visitor"
      );
    }
  }
);
// ---------- Get Visitor Directory ----------
export const getVisitorDirectory = createAsyncThunk(
  "guard/getVisitorDirectory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/getVisitors`, {
        withCredentials: true,
        headers: { "X-User-Type": "guard" },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch visitor directory"
      );
    }
  }
);

const initialState = {
  profile: null,
  residents: [],
  visitor: null,
  visitors: [],
  societies: [],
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
      // --- getGuardProfile ---
      .addCase(getGuardProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getGuardProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.profile.guard;
      })
      .addCase(getGuardProfile.rejected, (state, action) => {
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
      })
      // --- getVisitorDirectory ---
      .addCase(getVisitorDirectory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getVisitorDirectory.fulfilled, (state, action) => {
        state.loading = false;
        state.visitors = action.payload.visitors;
      })
      .addCase(getVisitorDirectory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // --- getSocieties ---
      .addCase(getSocieties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSocieties.fulfilled, (state, action) => {
        state.loading = false;
        state.societies = action.payload.societies;
      })
      .addCase(getSocieties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default guardProfileSlice.reducer;
