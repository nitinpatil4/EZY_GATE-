import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../config/api";

const BASE_URL = "/society_admin";

// API configuration helper
const getAuthConfig = () => ({
  withCredentials: true,
  headers: { "X-User-Type": "society_admin" },
});

// ====== Society Management Thunks ======
export const fetchSocietyByCode = createAsyncThunk(
  "society/fetchSocietyByCode",
  async (code, { rejectWithValue, getState }) => {
    try {
      const res = await api.get(
        `${BASE_URL}/societies/${code}`,
        getAuthConfig()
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
      const res = await api.get(`${BASE_URL}/societies`, getAuthConfig());
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to load societies"
      );
    }
  }
);
