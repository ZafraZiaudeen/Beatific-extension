import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchDailyQuestionApi, saveDailyAnswerApi } from "../api/dailyQuestionApi";
import type { DailyQuestionResponse, ApiError } from "@/api/types";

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

export const saveDailyAnswer = createAsyncThunk<
    void,
    { answer: string; questionId?: string },
    { rejectValue: ApiError }
>("dailyQuestion/saveAnswer", async ({ answer, questionId }) => {
    try {
        await saveDailyAnswerApi(answer, questionId);
    } catch (error) {
      
        console.warn("Failed to save answer to API:", error);
    }
});
