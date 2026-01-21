import { createSlice } from "@reduxjs/toolkit";
import { fetchQuote, fetchBibleVerse } from "@/actions/contentAction";
import type { Quote, BibleVerse } from "@/api/contentApi";

interface ContentState {
  quote: Quote | null;
  bibleVerse: BibleVerse | null;
  lastFetchDate: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: ContentState = {
  quote: null,
  bibleVerse: null,
  lastFetchDate: null,
  loading: false,
  error: null,
};

const contentSlice = createSlice({
  name: "content",
  initialState,
  reducers: {
    clearContent: (state) => {
      state.quote = null;
      state.bibleVerse = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Quote
    builder
      .addCase(fetchQuote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuote.fulfilled, (state, action) => {
        state.loading = false;
        state.quote = action.payload;
        const today = new Date().toISOString().split("T")[0];
        state.lastFetchDate = today;
      })
      .addCase(fetchQuote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch quote";
      });

    // Bible Verse
    builder
      .addCase(fetchBibleVerse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBibleVerse.fulfilled, (state, action) => {
        state.loading = false;
        state.bibleVerse = action.payload;
        const today = new Date().toISOString().split("T")[0];
        state.lastFetchDate = today;
      })
      .addCase(fetchBibleVerse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch bible verse";
      });
  },
});

export const { clearContent } = contentSlice.actions;
export default contentSlice.reducer;
