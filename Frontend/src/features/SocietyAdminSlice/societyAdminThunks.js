import { createAsyncThunk } from "@reduxjs/toolkit";
import { setUser } from "../AuthSlice";
import api from "../../config/api";

const BASE_URL = "/society_admin";

// API configuration helper
const getAuthConfig = () => ({
  withCredentials: true,
  headers: { "X-User-Type": "society_admin" },
});

// Society Management
export const createSociety = createAsyncThunk(
  "societyAdmin/createSociety",
  async (formData, { dispatch, rejectWithValue }) => {
    try {
      const res = await api.post(
        `${BASE_URL}/create-society`,
        formData,
        getAuthConfig()
      );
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
      const response = await api.get(
        `${BASE_URL}/society/profile`,
        getAuthConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch society info"
      );
    }
  }
);

// Notices Management
export const publishNotice = createAsyncThunk(
  "societyAdmin/publishNotice",
  async (noticeData, { rejectWithValue }) => {
    try {
      const response = await api.post(
        `${BASE_URL}/publish-notice`,
        noticeData,
        getAuthConfig()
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
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/getNotices`, getAuthConfig());
      console.log(response.data);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch notices"
      );
    }
  }
);

// Directory Management
export const getResidentDirectory = createAsyncThunk(
  "societyAdmin/getResidentDirectory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `${BASE_URL}/getResidentDirectory`,
        getAuthConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch resident directory"
      );
    }
  }
);

export const viewResident = createAsyncThunk(
  "societyAdmin/viewResident",
  async ({ residentId }, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `${BASE_URL}/getResident/${residentId}`,
        getAuthConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch resident details"
      );
    }
  }
);

export const deleteResident = createAsyncThunk(
  "societyAdmin/deleteResident",
  async ({ residentId }, { rejectWithValue }) => {
    try {
      await api.delete(
        `${BASE_URL}/deleteResident/${residentId}`,
        getAuthConfig()
      );
      return { residentId };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete resident"
      );
    }
  }
);

// Polls Management
export const publishPoll = createAsyncThunk(
  "societyAdmin/publishPoll",
  async (pollData, { rejectWithValue }) => {
    try {
      const response = await api.post(
        `${BASE_URL}/publish-poll`,
        pollData,
        getAuthConfig()
      );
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
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${BASE_URL}/getPolls`, getAuthConfig());
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch polls"
      );
    }
  }
);

// Guards Management
export const getGuardDirectory = createAsyncThunk(
  "societyAdmin/getGuardDirectory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `${BASE_URL}/getGuardDirectory`,
        getAuthConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch guard directory"
      );
    }
  }
);

export const viewGuard = createAsyncThunk(
  "societyAdmin/viewGuard",
  async ({ guardId }, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `${BASE_URL}/getGuard/${guardId}`,
        getAuthConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch guard details"
      );
    }
  }
);

// Other directories
export const getVisitorDirectory = createAsyncThunk(
  "societyAdmin/getVisitorDirectory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `${BASE_URL}/getVisitorDirectory`,
        getAuthConfig()
      );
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
      const response = await api.get(
        `${BASE_URL}/getComplaints`,
        getAuthConfig()
      );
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
      const response = await api.get(
        `${BASE_URL}/getSocietyAdminProfile`,
        getAuthConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch society admin profile"
      );
    }
  }
);

export const markComplaintStatus = createAsyncThunk(
  "societyAdmin/markComplaintStatus",
  async ({ complaintId, status }, { rejectWithValue }) => {
    try {
      const response = await api.put(
        `${BASE_URL}/complaints/${complaintId}/status`,
        { status }, // Send status in request body
        getAuthConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update complaint status"
      );
    }
  }
);
