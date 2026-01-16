import { createAsyncThunk } from "@reduxjs/toolkit";
import DailyQuestionApi from "../api/dailyQuestionApi";
import type { DailyQuestionResponse, ApiError } from "@/api/types";
import { serializeError } from "@/utils/errorSerializer";

export const fetchDailyQuestion = createAsyncThunk<
    DailyQuestionResponse,
    void,
    { rejectValue: ApiError }
>("dailyQuestion/fetch", async (_, { rejectWithValue }) => {
    try {
        const data = await DailyQuestionApi.fetchDailyQuestion();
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
        await DailyQuestionApi.saveAnswer(answer, questionId);
    } catch (error) {
        console.warn("Failed to save answer to API:", error);
    }
});
