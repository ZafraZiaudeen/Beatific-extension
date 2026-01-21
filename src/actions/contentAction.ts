import { createAsyncThunk } from "@reduxjs/toolkit";
import ContentApi, { type Quote, type BibleVerse } from "../api/contentApi";

export const fetchQuote = createAsyncThunk<Quote | null, string | undefined>(
  "content/fetchQuote",
  async (date, { rejectWithValue }) => {
    try {
      const response = await ContentApi.fetchQuote(date);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Failed to fetch quote");
    }
  }
);

export const fetchBibleVerse = createAsyncThunk<BibleVerse | null, string | undefined>(
  "content/fetchBibleVerse",
  async (date, { rejectWithValue }) => {
    try {
      const response = await ContentApi.fetchBibleVerse(date);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Failed to fetch bible verse");
    }
  }
);
