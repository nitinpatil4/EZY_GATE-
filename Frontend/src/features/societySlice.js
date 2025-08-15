import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { setUser } from "./authSlice";

import axios from "axios";

// Include credentials for cookie-based auth
axios.defaults.withCredentials = true;

//Society Admin Apis
export const createSociety = createAsyncThunk(
  "society/createSociety",
  async (formData, { dispatch, rejectWithValue }) => {
    try {
      const res = await axios.post(
        "/api/society-admin/create-society",
        formData
      );
      const { user } = res.data.data; //Axios wraps it in the data object

      await dispatch(setUser(user));

      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Creation failed");
    }
  }
);

// Admin apis
export const fetchSocietyByCode = createAsyncThunk(
  "society/fetchSocietyByCode",
  async (code, { rejectWithValue }) => {
    try {
      const res = await axios.get(`/api/societies/${code}`);
      return res.data; // society object
    } catch (err) {
      return rejectWithValue("Invalid society code");
    }
  }
);

export const fetchAllSocieties = createAsyncThunk(
  "society/fetchAllSocieties",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("/api/societies");
      return res.data; // array of societies
    } catch (err) {
      return rejectWithValue("Failed to load societies");
    }
  }
);

// ===== Initial State =====
const initialState = {
  allSocieties: [],
  selectedSociety: null,
  createdSociety: null,
  isLoading: false,
  isError: false,
  errorMessage: "",
};

// ===== Slice =====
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
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createSociety.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(createSociety.fulfilled, (state, action) => {
        state.isLoading = false;
        state.createdSociety = action.payload.newSociety;
      })
      .addCase(createSociety.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })

      // FETCH BY CODE
      .addCase(fetchSocietyByCode.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(fetchSocietyByCode.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedSociety = action.payload;
      })
      .addCase(fetchSocietyByCode.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })

      // FETCH ALL
      .addCase(fetchAllSocieties.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(fetchAllSocieties.fulfilled, (state, action) => {
        state.isLoading = false;
        state.allSocieties = action.payload;
      })
      .addCase(fetchAllSocieties.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      });
  },
});

// ===== Exports =====
export const { clearSelectedSociety, clearCreatedSociety } =
  societySlice.actions;
export default societySlice.reducer;
