import { createSlice } from "@reduxjs/toolkit";
import * as thunks from "./societyThunks";

// Constants
const initialState = {
  allSocieties: [],
  selectedSociety: null,
  createdSociety: null,
  isLoading: false,
  isError: false,
  errorMessage: "",
};

// Helper functions for common state updates
const handlePending = (state) => {
  state.isLoading = true;
  state.isError = false;
  state.errorMessage = "";
};

const handleFulfilled = (state) => {
  state.isLoading = false;
  state.isError = false;
  state.errorMessage = "";
};

const handleRejected = (state, action) => {
  state.isLoading = false;
  state.isError = true;
  state.errorMessage = action.payload;
};

// Slice
const societySlice = createSlice({
  name: "society",
  initialState,
  reducers: {
    clearSelectedSociety: (state) => {
      state.selectedSociety = null;
    },
    clearCreatedSociety: (state) => {
      state.createdSociety = null;
    },
    clearAllSocieties: (state) => {
      state.allSocieties = [];
    },
    clearError: (state) => {
      state.isError = false;
      state.errorMessage = "";
    },
    resetSocietyState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Fetch Society by Code
      .addCase(thunks.fetchSocietyByCode.pending, handlePending)
      .addCase(thunks.fetchSocietyByCode.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedSociety = action.payload;
      })
      .addCase(thunks.fetchSocietyByCode.rejected, handleRejected)

      // Fetch All Societies
      .addCase(thunks.fetchAllSocieties.pending, handlePending)
      .addCase(thunks.fetchAllSocieties.fulfilled, (state, action) => {
        state.isLoading = false;
        state.allSocieties = action.payload;
      })
      .addCase(thunks.fetchAllSocieties.rejected, handleRejected);
  },
});

// Exports
export const {
  clearSelectedSociety,
  clearCreatedSociety,
  clearAllSocieties,
  clearError,
  resetSocietyState,
} = societySlice.actions;

export default societySlice.reducer;
