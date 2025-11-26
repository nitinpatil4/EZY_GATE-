import { createSlice } from "@reduxjs/toolkit";
import * as thunks from "./authThunks";

// Constants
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

// Helper functions for common state updates
const handleAuthPending = (state) => {
  state.isLoading = true;
  state.isError = false;
  state.errorMessage = "";
};

const handleAuthSuccess = (state, action) => {
  state.isLoading = false;
  state.user = action.payload;
  state.societyId = action.payload.society;
  state.role = action.payload?.role || null;
  state.isError = false;
  state.errorMessage = "";
};

const handleAuthRejected = (state, action) => {
  state.isLoading = false;
  state.isError = true;
  state.errorMessage = action.payload;
};

const handlePasswordRecoverySuccess = (state) => {
  state.isLoading = false;
  state.isError = false;
  state.errorMessage = "";
};

// Slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.role = action.payload?.role || null;
    },
    setRole: (state, action) => {
      state.role = action.payload;
    },
    clearError: (state) => {
      state.isError = false;
      state.errorMessage = "";
    },
    clearPasswordRecovery: (state) => {
      state.securityQuestion = null;
      state.resetToken = null;
    },
    resetAuthState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Authentication thunks
      .addCase(thunks.signupUser.pending, handleAuthPending)
      .addCase(thunks.signupUser.fulfilled, handleAuthSuccess)
      .addCase(thunks.signupUser.rejected, handleAuthRejected)

      .addCase(thunks.loginUser.pending, handleAuthPending)
      .addCase(thunks.loginUser.fulfilled, handleAuthSuccess)
      .addCase(thunks.loginUser.rejected, handleAuthRejected)

      .addCase(thunks.logoutUser.fulfilled, (state) => {
        state.user = null;
        state.role = null;
        state.societyId = null;
        state.isLoading = false;
      })
      .addCase(thunks.logoutUser.rejected, handleAuthRejected)

      .addCase(thunks.fetchCurrentUser.pending, handleAuthPending)
      .addCase(thunks.fetchCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.role = action.payload?.role || null;
        state.societyId = action.payload.society;
      })
      .addCase(thunks.fetchCurrentUser.rejected, (state) => {
        state.isLoading = false;
        state.user = null;
        state.role = null;
        state.societyId = null;
      })

      // Password recovery thunks
      .addCase(thunks.checkEmail.pending, handleAuthPending)
      .addCase(thunks.checkEmail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.securityQuestion = action.payload.securityQuestion;
      })
      .addCase(thunks.checkEmail.rejected, handleAuthRejected)

      .addCase(thunks.verifySecurityAnswer.pending, handleAuthPending)
      .addCase(thunks.verifySecurityAnswer.fulfilled, (state, action) => {
        state.isLoading = false;
        state.resetToken = action.payload.resetToken;
      })
      .addCase(thunks.verifySecurityAnswer.rejected, handleAuthRejected)

      .addCase(thunks.resetPassword.pending, handleAuthPending)
      .addCase(thunks.resetPassword.fulfilled, (state) => {
        state.isLoading = false;
        state.resetToken = null;
        state.securityQuestion = null;
      })
      .addCase(thunks.resetPassword.rejected, handleAuthRejected)

      // Profile management thunks
      .addCase(thunks.updateProfile.pending, handleAuthPending)
      .addCase(thunks.updateProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.role = action.payload?.role || null;
      })
      .addCase(thunks.updateProfile.rejected, handleAuthRejected);
  },
});

export const {
  setUser,
  setRole,
  clearError,
  clearPasswordRecovery,
  resetAuthState,
} = authSlice.actions;

export default authSlice.reducer;
