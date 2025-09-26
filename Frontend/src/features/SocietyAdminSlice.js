import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../config/api";

const BASE_URL = "/society-admin";

// ---------------- Thunks ----------------
export const publishNotice = createAsyncThunk(
  "societyAdmin/publishNotice",
  async (noticeData, { rejectWithValue }) => {
    try {
      const response = await api.post(`${BASE_URL}/publish-notice`, noticeData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const getNotices = createAsyncThunk(
  "societyAdmin/getNotices",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/getNotices`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const getResidentDirectory = createAsyncThunk(
  "societyAdmin/getResidentDirectory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/getResidentDirectory`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const publishPoll = createAsyncThunk(
  "societyAdmin/publishPoll",
  async (pollData, { rejectWithValue }) => {
    try {
      const response = await api.post(`${BASE_URL}/publish-poll`, pollData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const getPolls = createAsyncThunk(
  "societyAdmin/getPolls",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/getPolls`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// ---------------- Initial State ----------------
const initialState = {
  profile: null,
  loading: false,
  error: null,
  notice: null,
  notices: [],
  residents: [],
  polls: [],
};

// ---------------- Slice ----------------
const societyAdminProfileSlice = createSlice({
  name: "societyAdmin",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // --- publishNotice ---
      .addCase(publishNotice.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(publishNotice.fulfilled, (state, action) => {
        state.loading = false;
        state.notice = action.payload.newNotice;
      })
      .addCase(publishNotice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to publish notice";
      })

      // --- getNotices ---
      .addCase(getNotices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getNotices.fulfilled, (state, action) => {
        state.loading = false;
        state.notices = action.payload.notices;
      })
      .addCase(getNotices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch notices";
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
        state.error = action.payload?.message || "Failed to fetch residents";
      })

      // --- publishPoll ---
      .addCase(publishPoll.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(publishPoll.fulfilled, (state, action) => {
        state.loading = false;
        state.polls.push(action.payload.newPoll);
      })
      .addCase(publishPoll.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to publish poll";
      })

      // --- getPolls ---
      .addCase(getPolls.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPolls.fulfilled, (state, action) => {
        state.loading = false;
        state.polls = action.payload.polls;
      })
      .addCase(getPolls.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch polls";
      });
  },
});

export default societyAdminProfileSlice.reducer;
