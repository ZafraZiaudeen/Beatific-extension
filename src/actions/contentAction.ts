import { createAsyncThunk } from "@reduxjs/toolkit";
import ContentService from "../services/contentService";
import type { Quote, BibleVerse } from "../api/contentApi";
import type { ApiError } from "@/api/types";
import { serializeError } from "@/utils/errorSerializer";

export const fetchQuote = createAsyncThunk<
  Quote | null,
  string | undefined,
  { rejectValue: ApiError }
>("content/fetchQuote", async (date, { rejectWithValue }) => {
  try {
    const data = await ContentService.fetchQuote(date);
    return data;
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});

export const fetchBibleVerse = createAsyncThunk<
  BibleVerse | null,
  string | undefined,
  { rejectValue: ApiError }
>("content/fetchBibleVerse", async (date, { rejectWithValue }) => {
  try {
    const data = await ContentService.fetchBibleVerse(date);
    return data;
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});
