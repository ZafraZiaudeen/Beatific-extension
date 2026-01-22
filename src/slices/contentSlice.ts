import { createSlice } from "@reduxjs/toolkit";
import { fetchQuote, fetchBibleVerse } from "../actions/contentAction";
import { type Quote, type BibleVerse } from "../api/contentApi";

interface ContentState {
  quote: Quote | null;
  bibleVerse: BibleVerse | null;
  loading: boolean;
  error: string | null;
  lastFetchDate: string | null;
}

const initialState: ContentState = {
  quote: null,
  bibleVerse: null,
  loading: false,
  error: null,
  lastFetchDate: null,
};

const contentSlice = createSlice({
  name: "content",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchQuote.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchQuote.fulfilled, (state, action) => {
      state.loading = false;
      state.quote = action.payload;
      state.lastFetchDate = new Date().toISOString().split("T")[0];
    });
    builder.addCase(fetchQuote.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    builder.addCase(fetchBibleVerse.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchBibleVerse.fulfilled, (state, action) => {
      state.loading = false;
      state.bibleVerse = action.payload;
      state.lastFetchDate = new Date().toISOString().split("T")[0];
    });
    builder.addCase(fetchBibleVerse.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
  },
});

export default contentSlice.reducer;
