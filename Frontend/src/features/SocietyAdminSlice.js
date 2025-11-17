import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { setUser } from "./AuthSlice";
import api from "../config/api";

const BASE_URL = "/society_admin";

// ---------------- Thunks ----------------
export const createSociety = createAsyncThunk(
  "societyAdmin/createSociety",
  async (formData, { dispatch, rejectWithValue, getState }) => {
    try {
      const res = await api.post(`${BASE_URL}/create-society`, formData, {
        withCredentials: true,
        headers: { "X-User-Type": "society_admin" },
      });
      const { user } = res.data.data;

      await dispatch(setUser(user));
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Creation failed");
    }
  }
);

export const getSocietyInfo = createAsyncThunk(
  "societyAdmin/getSocietyInfo",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/society/profile`, {
        withCredentials: true,
        headers: { "X-User-Type": "society_admin" },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch society info"
      );
    }
  }
);

export const publishNotice = createAsyncThunk(
  "societyAdmin/publishNotice",
  async (noticeData, { rejectWithValue, getState }) => {
    try {
      const response = await api.post(
        `${BASE_URL}/publish-notice`,
        noticeData,
        {
          withCredentials: true,
          headers: { "X-User-Type": "society_admin" },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to publish notice"
      );
    }
  }
);

export const getNotices = createAsyncThunk(
  "societyAdmin/getNotices",
  async (_, { rejectWithValue, getState }) => {
    try {
      const response = await api.get(`${BASE_URL}/getNotices`, {
        withCredentials: true,
        headers: { "X-User-Type": "society_admin" },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch notices"
      );
    }
  }
);

export const getResidentDirectory = createAsyncThunk(
  "societyAdmin/getResidentDirectory",
  async (_, { rejectWithValue, getState }) => {
    try {
      const response = await api.get(`${BASE_URL}/getResidentDirectory`, {
        withCredentials: true,
        headers: { "X-User-Type": "society_admin" },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch resident directory"
      );
    }
  }
);

export const publishPoll = createAsyncThunk(
  "societyAdmin/publishPoll",
  async (pollData, { rejectWithValue, getState }) => {
    try {
      const response = await api.post(`${BASE_URL}/publish-poll`, pollData, {
        withCredentials: true,
        headers: { "X-User-Type": "society_admin" },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to publish poll"
      );
    }
  }
);

export const getPolls = createAsyncThunk(
  "societyAdmin/getPolls",
  async (_, { rejectWithValue, getState }) => {
    try {
      const response = await api.get(`${BASE_URL}/getPolls`, {
        withCredentials: true,
        headers: { "X-User-Type": "society_admin" },
      });

      console.log("poll");

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch polls"
      );
    }
  }
);

export const getGuardDirectory = createAsyncThunk(
  "societyAdmin/getGuardDirectory",
  async (_, { rejectWithValue, getState }) => {
    try {
      const response = await api.get(`${BASE_URL}/getGuardDirectory`, {
        withCredentials: true,
        headers: { "X-User-Type": "society_admin" },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch guard directory"
      );
    }
  }
);

export const getVisitorDirectory = createAsyncThunk(
  "societyAdmin/getVisitorDirectory",
  async (_, { rejectWithValue, getState }) => {
    try {
      const response = await api.get(`${BASE_URL}/getVisitorDirectory`, {
        withCredentials: true,
        headers: { "X-User-Type": "society_admin" },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch visitor directory"
      );
    }
  }
);

export const getComplaints = createAsyncThunk(
  "societyAdmin/getComplaints",
  async (_, { rejectWithValue }) => {
    try {
      const config = {
        withCredentials: true,
        headers: {
          "X-User-Type": "society_admin",
          "Content-Type": "application/json",
        },
      };

      const response = await api.get(`${BASE_URL}/getComplaints`, config);
      return response.data.complaints;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch complaints"
      );
    }
  }
);

export const getSocietyAdminProfile = createAsyncThunk(
  "societyAdmin/getSocietyAdminProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/getSocietyAdminProfile`, {
        withCredentials: true,
        headers: { "X-User-Type": "society_admin" },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch society admin profile"
      );
    }
  }
);

export const viewResident = createAsyncThunk(
  "societyAdmin/viewResident",
  async ({ residentId }, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/getResident/${residentId}`, {
        withCredentials: true,
        headers: {
          "X-User-Type": "society_admin",
          "Content-Type": "application/json",
        },
      });
      console.log("view resident: ", response.data);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch resident details"
      );
    }
  }
);

export const viewGuard = createAsyncThunk(
  "societyAdmin/viewGuard",
  async ({ guardId }, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/getGuard/${guardId}`, {
        withCredentials: true,
        headers: { "X-User-Type": "society_admin" },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch guard details"
      );
    }
  }
);

export const deleteResident = createAsyncThunk(
  "societyAdmin/deleteResident",
  async ({ residentId }, { rejectWithValue }) => {
    try {
      const response = await api.delete(
        `${BASE_URL}/deleteResident/${residentId}`,
        {
          withCredentials: true,
          headers: { "X-User-Type": "society_admin" },
        }
      );
      return { residentId };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete resident"
      );
    }
  }
);

// ---------------- Initial State ----------------
const initialState = {
  profile: null,
  society: null,
  loading: false,
  error: null,
  notice: null,
  notices: [],
  residents: [],
  polls: [],
  guards: [],
  visitors: [],
  complaints: [],
  resident: null,
  guard: null,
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
        console.log(action.payload.residents);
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
      })
      // --- getComplaints ---
      .addCase(getComplaints.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getComplaints.fulfilled, (state, action) => {
        state.loading = false;
        state.complaints = action.payload;
      })
      .addCase(getComplaints.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // --- getSocietyInfo ---
      .addCase(getSocietyInfo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSocietyInfo.fulfilled, (state, action) => {
        state.loading = false;
        console.log(action.payload.society);

        state.society = action.payload.society;
      })
      .addCase(getSocietyInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // --- getSocietyAdminProfile ---
      .addCase(getSocietyAdminProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSocietyAdminProfile.fulfilled, (state, action) => {
        state.loading = false;
        console.log(action.payload);

        state.profile = action.payload.profile.societyAdmin;
      })
      .addCase(getSocietyAdminProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // --- viewResident ---
      .addCase(viewResident.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(viewResident.fulfilled, (state, action) => {
        state.loading = false;
        state.resident = action.payload.residentProfile;
      })
      .addCase(viewResident.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // --- viewGuard ---
      .addCase(viewGuard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(viewGuard.fulfilled, (state, action) => {
        state.loading = false;
        state.guard = action.payload.guard;
      })
      .addCase(viewGuard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // --- deleteResident ---
      .addCase(deleteResident.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteResident.fulfilled, (state, action) => {
        state.loading = false;
        state.residents = state.residents.filter(
          (resident) => resident._id !== action.payload.residentId
        );
      })
      .addCase(deleteResident.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCreatedSociety } = societyAdminProfileSlice.actions;
export default societyAdminProfileSlice.reducer;
