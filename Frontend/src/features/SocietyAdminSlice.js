import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { setUser } from "./AuthSlice";
import api from "../config/api";
import { act } from "react";

const BASE_URL = "/society-admin";

// ---------------- Thunks ----------------
export const createSociety = createAsyncThunk(
  "societyAdmin/createSociety",
  async (formData, { dispatch, rejectWithValue }) => {
    try {
      const res = await api.post(`${BASE_URL}/create-society`, formData);
      const { user } = res.data.data; //Axios wraps it in the data object

      await dispatch(setUser(user));

      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Creation failed");
    }
  }
);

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

export const getGuardDirectory = createAsyncThunk(
  "societyAdmin/getGuardDirectory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/getGuardDirectory`);

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const getVisitorDirectory = createAsyncThunk(
  "societyAdmin/getVisitorDirectory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/getVisitorDirectory`);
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
  guards: [],
  visitors: [],
  createdSociety: null,
};

// ---------------- Slice ----------------
const societyAdminProfileSlice = createSlice({
  name: "societyAdmin",
  initialState,
  reducers: {
    clearCreatedSociety: (state) => {
      state.createdSociety = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // --- createSociety ---
      .addCase(createSociety.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createSociety.fulfilled, (state, action) => {
        state.loading = false;
        state.createdSociety = action.payload.newSociety;
      })
      .addCase(createSociety.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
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
      })

      // --- getGuardDirectory ---
      .addCase(getGuardDirectory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getGuardDirectory.fulfilled, (state, action) => {
        state.guards = action.payload.guards;
        state.loading = false;
      })
      .addCase(getGuardDirectory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch guards";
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
        state.error = action.payload?.message || "Failed to fetch visitors";
      });
  },
});

export const { clearCreatedSociety } = societyAdminProfileSlice.actions;
export default societyAdminProfileSlice.reducer;
