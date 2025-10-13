import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../config/api";

const BASE_URL = "/users";

// ====== Async Thunks ======

// Helper function to get the role header from current state
const getRoleHeader = (getState) => {
  const role = getState().auth.role || "resident"; // default to resident if not set
  return { "X-User-Type": role };
};

// ---------- Signup ----------
export const signupUser = createAsyncThunk(
  "auth/signupUser",
  async (formData, { rejectWithValue, getState }) => {
    try {
      const res = await api.post(`${BASE_URL}/signup`, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
          ...getRoleHeader(getState),
        },
      });

      return res.data.user; // token stored in HTTP-only cookie
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Signup failed");
    }
  }
);

// ---------- Login ----------
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue, getState }) => {
    try {
      const { email, password } = credentials;
      const res = await api.post(
        `${BASE_URL}/login`,
        { email, password },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
            ...getRoleHeader(getState),
          },
        }
      );
      return res.data.user;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  }
);

// ---------- Logout ----------
export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, { rejectWithValue, getState }) => {
    try {
      await api.post(`${BASE_URL}/logout`, null, {
        withCredentials: true,
        headers: getRoleHeader(getState),
      });
      return true;
    } catch (err) {
      return rejectWithValue("Logout failed");
    }
  }
);

// ---------- Fetch Current User ----------
export const fetchCurrentUser = createAsyncThunk(
  "auth/fetchCurrentUser",
  async (_, { rejectWithValue, getState }) => {
    try {
      const res = await api.get(`${BASE_URL}/profile`, {
        withCredentials: true,
        headers: getRoleHeader(getState),
      });
      return res.data.data.user;
    } catch (err) {
      return rejectWithValue("Not logged in");
    }
  }
);

// ---------- Check Email ----------
export const checkEmail = createAsyncThunk(
  "auth/checkEmail",
  async (email, { rejectWithValue, getState }) => {
    try {
      const res = await api.post(
        `${BASE_URL}/check-email`,
        { email },
        {
          withCredentials: true,
          headers: getRoleHeader(getState),
        }
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Email check failed"
      );
    }
  }
);

// ---------- Verify Security Answer ----------
export const verifySecurityAnswer = createAsyncThunk(
  "auth/verifySecurityAnswer",
  async ({ email, answer }, { rejectWithValue, getState }) => {
    try {
      const res = await api.post(
        `${BASE_URL}/verify-security-answer`,
        { email, answer },
        {
          withCredentials: true,
          headers: getRoleHeader(getState),
        }
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Verification failed"
      );
    }
  }
);

// ---------- Reset Password ----------
export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ email, newPassword, resetToken }, { rejectWithValue, getState }) => {
    try {
      const res = await api.post(
        `${BASE_URL}/reset-password`,
        { email, newPassword, resetToken },
        {
          withCredentials: true,
          headers: getRoleHeader(getState),
        }
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Password reset failed"
      );
    }
  }
);

// ---------- Update Profile ----------
export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (profileData, { rejectWithValue, getState }) => {
    try {
      const { emailOrPhone, ...rest } = profileData;
      const updatedProfileData = { email: emailOrPhone, ...rest };
      const res = await api.put(`${BASE_URL}/profile`, updatedProfileData, {
        withCredentials: true,
        headers: getRoleHeader(getState),
      });
      return res.data.data.user;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Profile update failed"
      );
    }
  }
);

// ====== Initial State ======
const initialState = {
  user: null,
  role: null,
  societyId: null,
  isLoading: false,
  isError: false,
  errorMessage: "",
  securityQuestion: null,
  resetToken: null,
};

// ====== Slice ======
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.role = action.payload?.role || null;
    },
    setRole: (state, action) => {
      state.role = action.payload; // Allows manually setting role if needed
    },
  },
  extraReducers: (builder) => {
    const handleAuthSuccess = (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
      state.societyId = action.payload.society;
      state.role = action.payload?.role || null;
      state.isError = false;
    };

    builder
      // SIGNUP
      .addCase(signupUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(signupUser.fulfilled, handleAuthSuccess)
      .addCase(signupUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })
      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginUser.fulfilled, handleAuthSuccess)
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })
      // LOGOUT
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.role = null;
        state.isLoading = false;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isError = true;
        state.errorMessage = action.payload;
      })
      // FETCH CURRENT USER
      .addCase(fetchCurrentUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.role = action.payload?.role || null;
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.isLoading = false;
        state.user = null;
        state.role = null;
      })
      // CHECK EMAIL
      .addCase(checkEmail.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(checkEmail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.securityQuestion = action.payload.securityQuestion;
      })
      .addCase(checkEmail.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })
      // VERIFY SECURITY ANSWER
      .addCase(verifySecurityAnswer.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(verifySecurityAnswer.fulfilled, (state, action) => {
        state.isLoading = false;
        state.resetToken = action.payload.resetToken;
      })
      .addCase(verifySecurityAnswer.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })
      // RESET PASSWORD
      .addCase(resetPassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.isLoading = false;
        state.resetToken = null;
        state.securityQuestion = null;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })
      // UPDATE PROFILE
      .addCase(updateProfile.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.role = action.payload?.role || null;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      });
  },
});

export const { setUser, setRole } = authSlice.actions;
export default authSlice.reducer;
