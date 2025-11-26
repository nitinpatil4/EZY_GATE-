import { createSlice } from "@reduxjs/toolkit";
import * as thunks from "./societyAdminThunks";

// Constants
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

// Helper reducers
const handlePending = (state) => {
  state.loading = true;
  state.error = null;
};

const handleRejected = (state, action) => {
  state.loading = false;
  state.error = action.payload;
};

// Slice
const societyAdminSlice = createSlice({
  name: "societyAdmin",
  initialState,
  reducers: {
    clearCreatedSociety: (state) => {
      state.createdSociety = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentResident: (state) => {
      state.resident = null;
    },
    clearCurrentGuard: (state) => {
      state.guard = null;
    },
    resetSocietyAdminState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Specific fulfilled handlers FIRST
      .addCase(thunks.createSociety.fulfilled, (state, action) => {
        state.loading = false;
        state.createdSociety = action.payload.newSociety;
      })
      .addCase(thunks.getSocietyInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.society = action.payload.society;
      })
      .addCase(thunks.publishNotice.fulfilled, (state, action) => {
        state.loading = false;
        state.notice = action.payload.newNotice;
      })
      .addCase(thunks.getNotices.fulfilled, (state, action) => {
        state.loading = false;
        state.notices = action.payload.notices;
      })
      .addCase(thunks.getResidentDirectory.fulfilled, (state, action) => {
        state.loading = false;
        state.residents = action.payload.residents;
      })
      .addCase(thunks.viewResident.fulfilled, (state, action) => {
        state.loading = false;
        state.resident = action.payload.residentProfile;
      })
      .addCase(thunks.deleteResident.fulfilled, (state, action) => {
        state.loading = false;
        state.residents = state.residents.filter(
          (resident) => resident._id !== action.payload.residentId
        );
      })
      .addCase(thunks.publishPoll.fulfilled, (state, action) => {
        state.loading = false;
        state.polls.push(action.payload.newPoll);
      })
      .addCase(thunks.getPolls.fulfilled, (state, action) => {
        state.loading = false;
        state.polls = action.payload.polls;
      })
      .addCase(thunks.getGuardDirectory.fulfilled, (state, action) => {
        state.loading = false;
        state.guards = action.payload.guards;
      })
      .addCase(thunks.viewGuard.fulfilled, (state, action) => {
        state.loading = false;
        state.guard = action.payload.guard;
      })
      .addCase(thunks.getVisitorDirectory.fulfilled, (state, action) => {
        state.loading = false;
        state.visitors = action.payload.visitors;
      })
      .addCase(thunks.getComplaints.fulfilled, (state, action) => {
        state.loading = false;
        state.complaints = action.payload;
      })
      .addCase(thunks.getSocietyAdminProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.profile.societyAdmin;
      })

      .addCase(thunks.markComplaintStatus.fulfilled, (state, action) => {
        state.loading = false;

        const updatedComplaint = action.payload.complaint;

        if (updatedComplaint) {
          const index = state.complaints.findIndex(
            (complaint) => complaint._id === updatedComplaint._id
          );

          if (index !== -1) {
            state.complaints[index] = updatedComplaint;
          }
        }
      })

      // Common pending/rejected handlers LAST (addMatcher after addCase)
      .addMatcher(
        (action) =>
          action.type.startsWith("societyAdmin/") &&
          action.type.endsWith("/pending"),
        handlePending
      )
      .addMatcher(
        (action) =>
          action.type.startsWith("societyAdmin/") &&
          action.type.endsWith("/rejected"),
        handleRejected
      );
  },
});

export const {
  clearCreatedSociety,
  clearError,
  clearCurrentResident,
  clearCurrentGuard,
  resetSocietyAdminState,
} = societyAdminSlice.actions;

export default societyAdminSlice.reducer;
