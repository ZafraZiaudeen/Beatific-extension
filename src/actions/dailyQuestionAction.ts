import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchDailyQuestionApi, saveDailyAnswerApi } from "../api/dailyQuestionApi";
import type { DailyQuestionResponse, ApiError } from "@/api/types";

/**
 * Async thunk to fetch the daily question from the API
 * Falls back to default question if API fails
 */
export const fetchDailyQuestion = createAsyncThunk<
    DailyQuestionResponse,
    void,
    { rejectValue: ApiError }
>("dailyQuestion/fetch", async (_, { rejectWithValue }) => {
    try {
        const data = await fetchDailyQuestionApi();
        return data;
    } catch (error) {
        return rejectWithValue(error as ApiError);
    }
});

/**
 * Async thunk to save the daily answer to the API
 * This is optional - answer is always saved locally first
 */
export const saveDailyAnswer = createAsyncThunk<
    void,
    { answer: string; questionId?: string },
    { rejectValue: ApiError }
>("dailyQuestion/saveAnswer", async ({ answer, questionId }) => {
    try {
        await saveDailyAnswerApi(answer, questionId);
    } catch (error) {
        // Don't reject - saving to API is optional
        // Answer is already saved locally
        console.warn("Failed to save answer to API:", error);
    }
});
