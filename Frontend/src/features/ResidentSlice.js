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

export const getResidentProfile = createAsyncThunk(
  "resident/getResidentProfile",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`${BASE_URL}/profile`, {
        withCredentials: true,
      });
      console.log(res.data.residentProfile);

      return res.data.residentProfile;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch resident profile"
      );
    }
  }
);

export const getVisitorRequests = createAsyncThunk(
  "resident/getVisitorRequests",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`${BASE_URL}/requests`);
      return res.data.requests;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to get visitor requests"
      );
    }
  }
);

export const approveVisitor = createAsyncThunk(
  "resident/approveVisitor",
  async (visitorId, { rejectWithValue }) => {
    try {
      const res = await api.put(`${BASE_URL}/approve/${visitorId}`);
      return res.data.visitor;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to approve visitor"
      );
    }
  }
);

export const rejectVisitor = createAsyncThunk(
  "resident/rejectVisitor",
  async (visitorId, { rejectWithValue }) => {
    try {
      const res = await api.put(`${BASE_URL}/reject/${visitorId}`);
      return res.data.visitor;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to reject visitor"
      );
    }
  }
);

export const getPolls = createAsyncThunk(
  "resident/getPolls",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`${BASE_URL}/getPolls`);
      console.log(res.data.polls);

      return res.data.polls;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch polls"
      );
    }
  }
);

export const getNotices = createAsyncThunk(
  "resident/getNotices",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`${BASE_URL}/getnotices`);
      console.log(res.data.notices);

      return res.data.notices;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch notices"
      );
    }
  }
);

const initialState = {
  profile: null,
  visitorRequests: [],
  polls: [],
  notices: [],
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
      })
      // Handle getVisitorRequests pending
      .addCase(getVisitorRequests.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle getVisitorRequests fulfilled
      .addCase(getVisitorRequests.fulfilled, (state, action) => {
        state.loading = false;
        state.visitorRequests = action.payload;
        state.error = null;
      })
      // Handle getVisitorRequests rejected
      .addCase(getVisitorRequests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Handle approveVisitor pending
      .addCase(approveVisitor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle approveVisitor fulfilled
      .addCase(approveVisitor.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.visitorRequests.findIndex(
          (v) => v._id === action.payload._id
        );
        if (index !== -1) {
          state.visitorRequests[index] = action.payload;
        }
      })
      // Handle approveVisitor rejected
      .addCase(approveVisitor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Handle rejectVisitor pending
      .addCase(rejectVisitor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle rejectVisitor fulfilled
      .addCase(rejectVisitor.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.visitorRequests.findIndex(
          (v) => v._id === action.payload._id
        );
        if (index !== -1) {
          state.visitorRequests[index] = action.payload;
        }
      })
      // Handle rejectVisitor rejected
      .addCase(rejectVisitor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Handle viewPolls pending
      .addCase(getPolls.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle getPolls fulfilled
      .addCase(getPolls.fulfilled, (state, action) => {
        state.loading = false;
        state.polls = action.payload;
      })
      // Handle getPolls rejected
      .addCase(getPolls.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Handle getNotices pending
      .addCase(getNotices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle getNotices fulfilled
      .addCase(getNotices.fulfilled, (state, action) => {
        state.loading = false;
        state.notices = action.payload;
      })
      // Handle getNotices rejected
      .addCase(getNotices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Handle getResidentProfile pending
      .addCase(getResidentProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle getResidentProfile fulfilled
      .addCase(getResidentProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
        state.error = null;
      })
      // Handle getResidentProfile rejected
      .addCase(getResidentProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, resetProfile } = residentProfileSlice.actions;
export default residentProfileSlice.reducer;
