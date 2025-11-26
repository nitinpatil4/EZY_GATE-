import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../config/api";

const BASE_URL = "/users";

// Helper function to get the role header from current state
const getRoleHeader = (getState) => {
  const role = getState().auth.role || "resident"; // default to resident if not set
  return { "X-User-Type": role };
};

// Common request configuration helper
const getAuthConfig = (getState, additionalHeaders = {}) => ({
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    ...getRoleHeader(getState),
    ...additionalHeaders,
  },
});

// ====== Authentication Thunks ======
export const signupUser = createAsyncThunk(
  "auth/signupUser",
  async (formData, { rejectWithValue, getState }) => {
    try {
      const res = await api.post(
        `${BASE_URL}/signup`,
        formData,
        getAuthConfig(getState)
      );
      return res.data.user;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Signup failed");
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue, getState }) => {
    try {
      const { email, password } = credentials;
      const res = await api.post(
        `${BASE_URL}/login`,
        { email, password },
        getAuthConfig(getState)
      );
      return res.data.user;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, { rejectWithValue, getState }) => {
    try {
      await api.post(`${BASE_URL}/logout`, null, getAuthConfig(getState));
      return true;
    } catch (err) {
      return rejectWithValue("Logout failed");
    }
  }
);

export const fetchCurrentUser = createAsyncThunk(
  "auth/fetchCurrentUser",
  async (_, { rejectWithValue, getState }) => {
    try {
      const res = await api.get(`${BASE_URL}/profile`, getAuthConfig(getState));
      return res.data.data.user;
    } catch (err) {
      return rejectWithValue("Not logged in");
    }
  }
);

// ====== Password Recovery Thunks ======
export const checkEmail = createAsyncThunk(
  "auth/checkEmail",
  async (email, { rejectWithValue, getState }) => {
    try {
      const res = await api.post(
        `${BASE_URL}/check-email`,
        { email },
        getAuthConfig(getState)
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Email check failed"
      );
    }
  }
);

export const verifySecurityAnswer = createAsyncThunk(
  "auth/verifySecurityAnswer",
  async ({ email, answer }, { rejectWithValue, getState }) => {
    try {
      const res = await api.post(
        `${BASE_URL}/verify-security-answer`,
        { email, answer },
        getAuthConfig(getState)
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Verification failed"
      );
    }
  }
);

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ email, newPassword, resetToken }, { rejectWithValue, getState }) => {
    try {
      const res = await api.post(
        `${BASE_URL}/reset-password`,
        { email, newPassword, resetToken },
        getAuthConfig(getState)
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Password reset failed"
      );
    }
  }
);

// ====== Profile Management Thunks ======
export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (profileData, { rejectWithValue, getState }) => {
    try {
      const { emailOrPhone, ...rest } = profileData;
      const updatedProfileData = { email: emailOrPhone, ...rest };

      const res = await api.put(
        `${BASE_URL}/profile`,
        updatedProfileData,
        getAuthConfig(getState)
      );
      return res.data.data.user;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Profile update failed"
      );
    }
  }
);
