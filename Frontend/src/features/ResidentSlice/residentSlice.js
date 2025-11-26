import { createSlice } from "@reduxjs/toolkit";
import * as thunks from "./residentThunks";

// Constants
const initialState = {
  flats: [],
  profile: null,
  visitorRequests: [],
  polls: [],
  notices: [],
  complaints: [],
  societies: [],
  loading: false,
  error: null,
};

// Helper functions for common state updates
const handlePending = (state) => {
  state.loading = true;
  state.error = null;
};

const handleFulfilled = (state) => {
  state.loading = false;
  state.error = null;
};

const handleRejected = (state, action) => {
  state.loading = false;
  state.error = action.payload;
};

// Helper to update item in array
const updateItemInArray = (array, updatedItem, idKey = "_id") => {
  const index = array.findIndex((item) => item[idKey] === updatedItem[idKey]);
  if (index !== -1) {
    array[index] = updatedItem;
  }
};

// Slice
const residentSlice = createSlice({
  name: "resident",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    resetProfile: (state) => {
      state.profile = null;
      state.loading = false;
      state.error = null;
    },
    clearVisitorRequests: (state) => {
      state.visitorRequests = [];
    },
    clearComplaints: (state) => {
      state.complaints = [];
    },
    resetResidentState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Profile Management
      .addCase(thunks.createResidentProfile.pending, handlePending)
      .addCase(thunks.createResidentProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(thunks.createResidentProfile.rejected, handleRejected)

      .addCase(thunks.getResidentProfile.pending, handlePending)
      .addCase(thunks.getResidentProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.profile;
      })
      .addCase(thunks.getResidentProfile.rejected, handleRejected)

      .addCase(thunks.updateResidentProfile.pending, handlePending)
      .addCase(thunks.updateResidentProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.profile;
      })
      .addCase(thunks.updateResidentProfile.rejected, handleRejected)

      // Visitor Management
      .addCase(thunks.getVisitorRequests.pending, handlePending)
      .addCase(thunks.getVisitorRequests.fulfilled, (state, action) => {
        state.loading = false;
        state.visitorRequests = action.payload;
      })
      .addCase(thunks.getVisitorRequests.rejected, handleRejected)

      .addCase(thunks.approveVisitor.pending, handlePending)
      .addCase(thunks.approveVisitor.fulfilled, (state, action) => {
        state.loading = false;
        updateItemInArray(state.visitorRequests, action.payload);
      })
      .addCase(thunks.approveVisitor.rejected, handleRejected)

      .addCase(thunks.rejectVisitor.pending, handlePending)
      .addCase(thunks.rejectVisitor.fulfilled, (state, action) => {
        state.loading = false;
        updateItemInArray(state.visitorRequests, action.payload);
      })
      .addCase(thunks.rejectVisitor.rejected, handleRejected)

      // Polls Management
      .addCase(thunks.getPolls.pending, handlePending)
      .addCase(thunks.getPolls.fulfilled, (state, action) => {
        state.loading = false;
        state.polls = action.payload;
      })
      .addCase(thunks.getPolls.rejected, handleRejected)

      .addCase(thunks.votePoll.pending, handlePending)
      .addCase(thunks.votePoll.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.poll) {
          updateItemInArray(state.polls, action.payload.poll);
        }
      })
      .addCase(thunks.votePoll.rejected, handleRejected)

      // Notices Management
      .addCase(thunks.getNotices.pending, handlePending)
      .addCase(thunks.getNotices.fulfilled, (state, action) => {
        state.loading = false;
        state.notices = action.payload;
      })
      .addCase(thunks.getNotices.rejected, handleRejected)

      // Complaints Management
      .addCase(thunks.requestComplaint.pending, handlePending)
      .addCase(thunks.requestComplaint.fulfilled, (state, action) => {
        state.loading = false;
        state.complaints.push(action.payload);
      })
      .addCase(thunks.requestComplaint.rejected, handleRejected)

      .addCase(thunks.getComplaints.pending, handlePending)
      .addCase(thunks.getComplaints.fulfilled, (state, action) => {
        state.loading = false;
        state.complaints = action.payload;
      })
      .addCase(thunks.getComplaints.rejected, handleRejected)

      // Society & Flat Management
      .addCase(thunks.getSocieties.pending, handlePending)
      .addCase(thunks.getSocieties.fulfilled, (state, action) => {
        state.loading = false;
        state.societies = action.payload.societies;
      })
      .addCase(thunks.getSocieties.rejected, handleRejected)

      .addCase(thunks.getFlats.pending, handlePending)
      .addCase(thunks.getFlats.fulfilled, (state, action) => {
        state.loading = false;
        state.flats = action.payload;
      })
      .addCase(thunks.getFlats.rejected, handleRejected);
  },
});

export const {
  clearError,
  resetProfile,
  clearVisitorRequests,
  clearComplaints,
  resetResidentState,
} = residentSlice.actions;

export default residentSlice.reducer;
