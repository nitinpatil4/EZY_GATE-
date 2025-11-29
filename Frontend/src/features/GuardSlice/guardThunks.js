import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../config/api";

const BASE_URL = "/guard";

// Common request configuration helper
const getGuardConfig = (additionalHeaders = {}) => ({
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    "X-User-Type": "guard",
    ...additionalHeaders,
  },
});

// ====== Profile Management Thunks ======
export const getSocieties = createAsyncThunk(
  "guard/getSocieties",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `${BASE_URL}/getSocieties`,
        getGuardConfig()
      );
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
  async (formData, { rejectWithValue }) => {
    console.log(formData);

    try {
      const res = await api.post(
        `${BASE_URL}/joinSociety`,
        formData,
        getGuardConfig()
      );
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
      const response = await api.get(
        `${BASE_URL}/getGuardProfile`,
        getGuardConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch guard profile"
      );
    }
  }
);

// ====== Resident Management Thunks ======
export const getResidentDirectory = createAsyncThunk(
  "guard/getResidentDirectory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `${BASE_URL}/getResidents`,
        getGuardConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch resident directory"
      );
    }
  }
);

// ====== Visitor Management Thunks ======
export const checkInVisitor = createAsyncThunk(
  "guard/checkInVisitor",
  async (visitorData, { rejectWithValue }) => {
    try {
      const response = await api.put(
        `${BASE_URL}/checkInVisitor`,
        visitorData,
        getGuardConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to check in visitor"
      );
    }
  }
);

export const checkOutVisitor = createAsyncThunk(
  "guard/checkOutVisitor",
  async (visitorId, { rejectWithValue }) => {
    try {
      const response = await api.put(
        `${BASE_URL}/checkOutVisitor/${visitorId}`,
        {},
        getGuardConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to check out visitor"
      );
    }
  }
);

export const getVisitorDirectory = createAsyncThunk(
  "guard/getVisitorDirectory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `${BASE_URL}/getVisitors`,
        getGuardConfig()
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch visitor directory"
      );
    }
  }
);
