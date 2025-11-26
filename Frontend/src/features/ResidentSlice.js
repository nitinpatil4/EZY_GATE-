import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../config/api";

const BASE_URL = "/resident";

// ---------- Create Resident Profile ----------
export const createResidentProfile = createAsyncThunk(
  "resident/createResidentProfile",
  async (formData, { rejectWithValue, getState }) => {
    try {
      const res = await api.post(`${BASE_URL}/join`, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
          "X-User-Type": "resident",
        },
      });

      return res.data.resident;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Join failed");
    }
  }
);

// ---------- Get Resident Profile ----------
export const getResidentProfile = createAsyncThunk(
  "resident/getResidentProfile",
  async (_, { rejectWithValue, getState }) => {
    try {
      const res = await api.get(`${BASE_URL}/profile`, {
        withCredentials: true,
        headers: { "X-User-Type": "resident" },
      });

      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch resident profile"
      );
    }
  }
);

// ---------- Update Resident Profile ----------
export const updateResidentProfile = createAsyncThunk(
  "resident/updateResidentProfile",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await api.put(`${BASE_URL}/profile`, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
          "X-User-Type": "resident",
        },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update profile"
      );
    }
  }
);

// ---------- Visitor Requests ----------
export const getVisitorRequests = createAsyncThunk(
  "resident/getVisitorRequests",
  async (_, { rejectWithValue, getState }) => {
    try {
      console.log("visitor requests");

      const res = await api.get(`${BASE_URL}/requests`, {
        withCredentials: true,
        headers: { "X-User-Type": "resident" },
      });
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
  async (visitorId, { rejectWithValue, getState }) => {
    try {
      const res = await api.put(`${BASE_URL}/approve/${visitorId}`, null, {
        withCredentials: true,
        headers: { "X-User-Type": "resident" },
      });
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
  async (visitorId, { rejectWithValue, getState }) => {
    try {
      const res = await api.put(`${BASE_URL}/reject/${visitorId}`, null, {
        withCredentials: true,
        headers: { "X-User-Type": "resident" },
      });
      return res.data.visitor;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to reject visitor"
      );
    }
  }
);

// ---------- Polls ----------
export const getPolls = createAsyncThunk(
  "resident/getPolls",
  async (_, { rejectWithValue, getState }) => {
    try {
      const res = await api.get(`${BASE_URL}/getPolls`, {
        withCredentials: true,
        headers: { "X-User-Type": "resident" },
      });
      return res.data.polls;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch polls"
      );
    }
  }
);

export const votePoll = createAsyncThunk(
  "resident/votePoll",
  async ({ pollId, selectedOption }, { rejectWithValue }) => {
    try {
      const res = await api.post(
        `${BASE_URL}/vote/${pollId}`,
        { selectedOption },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
            "X-User-Type": "resident",
          },
        }
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to vote on poll"
      );
    }
  }
);

// ---------- Notices ----------
export const getNotices = createAsyncThunk(
  "resident/getNotices",
  async (_, { rejectWithValue, getState }) => {
    try {
      const res = await api.get(`${BASE_URL}/getnotices`, {
        withCredentials: true,
        headers: { "X-User-Type": "resident" },
      });
      return res.data.notices;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch notices"
      );
    }
  }
);

//----------Complaints ----------
export const requestComplaint = createAsyncThunk(
  "resident/requestComplaint",
  async (complaintData, { rejectWithValue }) => {
    try {
      const res = await api.post(
        `${BASE_URL}/requestComplaint`,
        complaintData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
            "X-User-Type": "resident",
          },
        }
      );
      return res.data.complaint;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to submit complaint"
      );
    }
  }
);

export const getComplaints = createAsyncThunk(
  "resident/getComplaints",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`${BASE_URL}/getComplaints`, {
        withCredentials: true,
        headers: { "X-User-Type": "resident" },
      });
      return res.data.complaints;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch complaints"
      );
    }
  }
);

// ---------- Get Societies ----------
export const getSocieties = createAsyncThunk(
  "resident/getSocieties",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`${BASE_URL}/getSocieties`, {
        withCredentials: true,
        headers: { "X-User-Type": "resident" },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to get societies"
      );
    }
  }
);

export const getFlats = createAsyncThunk(
  "resident/getFlats",
  async (societyName, { rejectWithValue }) => {
    try {
      const res = await api.post(
        `${BASE_URL}/flats`,
        { societyName },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
            "X-User-Type": "resident",
          },
        }
      );
      return res.data.wings;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to get flats"
      );
    }
  }
);

const initialState = {
  flats: [],
  profile: null,
  visitorRequests: [],
  polls: [],
  notices: [],
  complaints: [],
  societies: [],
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
      // Handle votePoll pending
      .addCase(votePoll.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle votePoll fulfilled
      .addCase(votePoll.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.poll) {
          const index = state.polls.findIndex(
            (p) => p._id === action.payload.poll._id
          );
          if (index !== -1) {
            state.polls[index] = action.payload.poll;
          }
        }
      })
      // Handle votePoll rejected
      .addCase(votePoll.rejected, (state, action) => {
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
        state.profile = action.payload.profile;
        state.error = null;
      })
      // Handle getResidentProfile rejected
      .addCase(getResidentProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Handle requestComplaint pending
      .addCase(requestComplaint.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle requestComplaint fulfilled
      .addCase(requestComplaint.fulfilled, (state, action) => {
        state.loading = false;
        state.complaints.push(action.payload);
      })
      // Handle requestComplaint rejected
      .addCase(requestComplaint.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Handle getComplaints pending
      .addCase(getComplaints.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle getComplaints fulfilled
      .addCase(getComplaints.fulfilled, (state, action) => {
        state.loading = false;
        state.complaints = action.payload;
      })
      // Handle getComplaints rejected
      .addCase(getComplaints.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Handle getSocieties pending
      .addCase(getSocieties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle getSocieties fulfilled
      .addCase(getSocieties.fulfilled, (state, action) => {
        state.loading = false;
        state.societies = action.payload.societies;
      })
      // Handle getSocieties rejected
      .addCase(getSocieties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Handle getFlats pending
      .addCase(getFlats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle getFlats fulfilled
      .addCase(getFlats.fulfilled, (state, action) => {
        state.loading = false;
        state.flats = action.payload;
      })
      // Handle getFlats rejected
      .addCase(getFlats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Handle updateResidentProfile pending
      .addCase(updateResidentProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle updateResidentProfile fulfilled
      .addCase(updateResidentProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.profile;
        state.error = null;
      })
      // Handle updateResidentProfile rejected
      .addCase(updateResidentProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, resetProfile } = residentProfileSlice.actions;
export default residentProfileSlice.reducer;
