import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "/api/society-admin";
// Async thunk for publishing a notice
export const publishNotice = createAsyncThunk(
  "societyAdminProfile/publishNotice",
  async (noticeData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${BASE_URL}/publish-notice`,
        noticeData
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const initialState = {
  profile: null,
  loading: false,
  error: null,
  notice: null,
};

const societyAdminProfileSlice = createSlice({
  name: "societyAdminProfile",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(publishNotice.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(publishNotice.fulfilled, (state, action) => {
        state.loading = false;
        state.notice = action.payload.data;
      })
      .addCase(publishNotice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      });
  },
});

export default societyAdminProfileSlice.reducer;
