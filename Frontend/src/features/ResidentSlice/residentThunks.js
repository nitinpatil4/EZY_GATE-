import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../config/api";

const BASE_URL = "/resident";

// Common request configuration helper
const getResidentConfig = (additionalHeaders = {}) => ({
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    "X-User-Type": "resident",
    ...additionalHeaders,
  },
});

// ====== Profile Management Thunks ======
export const createResidentProfile = createAsyncThunk(
  "resident/createResidentProfile",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await api.post(
        `${BASE_URL}/join`,
        formData,
        getResidentConfig()
      );
      return res.data.resident;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Join failed");
    }
  }
);

export const getResidentProfile = createAsyncThunk(
  "resident/getResidentProfile",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`${BASE_URL}/profile`, getResidentConfig());
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch resident profile"
      );
    }
  }
);

export const updateResidentProfile = createAsyncThunk(
  "resident/updateResidentProfile",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await api.put(
        `${BASE_URL}/profile`,
        formData,
        getResidentConfig()
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update profile"
      );
    }
  }
);

// ====== Visitor Management Thunks ======
export const getVisitorRequests = createAsyncThunk(
  "resident/getVisitorRequests",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`${BASE_URL}/requests`, getResidentConfig());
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
      const res = await api.put(
        `${BASE_URL}/approve/${visitorId}`,
        {}, // Send empty object instead of null
        getResidentConfig()
      );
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
      const res = await api.put(
        `${BASE_URL}/reject/${visitorId}`,
        {}, // Changed from null to empty object
        getResidentConfig()
      );
      return res.data.visitor;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to reject visitor"
      );
    }
  }
);

// ====== Polls Management Thunks ======
export const getPolls = createAsyncThunk(
  "resident/getPolls",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`${BASE_URL}/getPolls`, getResidentConfig());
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
        getResidentConfig()
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to vote on poll"
      );
    }
  }
);

// ====== Notices Management Thunks ======
export const getNotices = createAsyncThunk(
  "resident/getNotices",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`${BASE_URL}/getnotices`, getResidentConfig());
      return res.data.notices;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch notices"
      );
    }
  }
);

// ====== Complaints Management Thunks ======
export const requestComplaint = createAsyncThunk(
  "resident/requestComplaint",
  async (complaintData, { rejectWithValue }) => {
    try {
      const res = await api.post(
        `${BASE_URL}/requestComplaint`,
        complaintData,
        getResidentConfig()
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
      const res = await api.get(
        `${BASE_URL}/getComplaints`,
        getResidentConfig()
      );
      return res.data.complaints;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch complaints"
      );
    }
  }
);

// ====== Society & Flat Management Thunks ======
export const getSocieties = createAsyncThunk(
  "resident/getSocieties",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(
        `${BASE_URL}/getSocieties`,
        getResidentConfig()
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to get societies"
      );
    }
  }
);

export const getWings = createAsyncThunk(
  "resident/getWings",
  async (societyName, { rejectWithValue }) => {
    console.log("societyName:", societyName);

    try {
      const res = await api.post(
        `${BASE_URL}/wings`,
        { societyName },
        getResidentConfig()
      );

      console.log("wingsData:", res.data.wings);

      return res.data.wings;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to get flats"
      );
    }
  }
);
