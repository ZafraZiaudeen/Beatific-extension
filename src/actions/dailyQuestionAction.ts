import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchDailyQuestionApi, saveDailyAnswerApi } from "../api/dailyQuestionApi";
import type { DailyQuestionResponse, ApiError } from "@/api/types";

const serializeError = (error: unknown): ApiError => {
    if (error && typeof error === 'object' && 'message' in error && 'status' in error) {
        return error as ApiError;
    }
    if (error instanceof Error) {
        return { message: error.message, status: 500 };
    }
    return { message: 'An unknown error occurred', status: 500 };
};

export const fetchDailyQuestion = createAsyncThunk<
    DailyQuestionResponse,
    void,
    { rejectValue: ApiError }
>("dailyQuestion/fetch", async (_, { rejectWithValue }) => {
    try {
        const data = await fetchDailyQuestionApi();
        return data;
    } catch (error) {
        return rejectWithValue(serializeError(error));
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
