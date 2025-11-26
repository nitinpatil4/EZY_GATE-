import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../config/api";

const BASE_URL = "/society-admin";

// Helper to get role header
const getRoleHeader = (getState) => {
  const role = getState()?.auth?.role || "society-admin";
  return { "X-User-Type": role };
};

// Common request configuration helper
const getSocietyConfig = (getState, additionalHeaders = {}) => ({
  withCredentials: true,
  headers: {
    ...getRoleHeader(getState),
    ...additionalHeaders,
  },
});

// ====== Society Management Thunks ======
export const fetchSocietyByCode = createAsyncThunk(
  "society/fetchSocietyByCode",
  async (code, { rejectWithValue, getState }) => {
    try {
      const res = await api.get(
        `${BASE_URL}/societies/${code}`,
        getSocietyConfig(getState)
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Invalid society code"
      );
    }
  }
);

export const fetchAllSocieties = createAsyncThunk(
  "society/fetchAllSocieties",
  async (_, { rejectWithValue, getState }) => {
    try {
      const res = await api.get(
        `${BASE_URL}/societies`,
        getSocietyConfig(getState)
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to load societies"
      );
    }
  }
);
