import { createSlice } from "@reduxjs/toolkit";
import * as thunks from "./guardThunks";

// Constants
const initialState = {
  profile: null,
  residents: [],
  visitor: null,
  visitors: [],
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

// Slice
const guardSlice = createSlice({
  name: "guard",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearVisitor: (state) => {
      state.visitor = null;
    },
    clearVisitors: (state) => {
      state.visitors = [];
    },
    clearResidents: (state) => {
      state.residents = [];
    },
    resetGuardState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Profile Management
      .addCase(thunks.createGuardProfile.pending, handlePending)
      .addCase(thunks.createGuardProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(thunks.createGuardProfile.rejected, handleRejected)

      .addCase(thunks.getGuardProfile.pending, handlePending)
      .addCase(thunks.getGuardProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.profile.guard;
      })
      .addCase(thunks.getGuardProfile.rejected, handleRejected)

      .addCase(thunks.getSocieties.pending, handlePending)
      .addCase(thunks.getSocieties.fulfilled, (state, action) => {
        state.loading = false;
        state.societies = action.payload.societies;
      })
      .addCase(thunks.getSocieties.rejected, handleRejected)

      // Resident Management
      .addCase(thunks.getResidentDirectory.pending, handlePending)
      .addCase(thunks.getResidentDirectory.fulfilled, (state, action) => {
        state.loading = false;
        state.residents = action.payload.residents;
      })
      .addCase(thunks.getResidentDirectory.rejected, handleRejected)

      // Visitor Management
      .addCase(thunks.checkInVisitor.pending, handlePending)
      .addCase(thunks.checkInVisitor.fulfilled, (state, action) => {
        state.loading = false;
        state.visitor = action.payload.visitor;
      })
      .addCase(thunks.checkInVisitor.rejected, handleRejected)

      .addCase(thunks.checkOutVisitor.pending, handlePending)
      .addCase(thunks.checkOutVisitor.fulfilled, (state, action) => {
        state.loading = false;
        // Update the specific visitor in the visitors array if needed
        if (action.payload.visitor) {
          const index = state.visitors.findIndex(
            (v) => v._id === action.payload.visitor._id
          );
          if (index !== -1) {
            state.visitors[index] = action.payload.visitor;
          }
        }
      })
      .addCase(thunks.checkOutVisitor.rejected, handleRejected)

      .addCase(thunks.getVisitorDirectory.pending, handlePending)
      .addCase(thunks.getVisitorDirectory.fulfilled, (state, action) => {
        state.loading = false;
        state.visitors = action.payload.visitors;
      })
      .addCase(thunks.getVisitorDirectory.rejected, handleRejected);
  },
});

export const {
  clearError,
  clearVisitor,
  clearVisitors,
  clearResidents,
  resetGuardState,
} = guardSlice.actions;

export default guardSlice.reducer;
