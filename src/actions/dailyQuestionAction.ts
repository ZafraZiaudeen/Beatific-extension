import { createAsyncThunk } from "@reduxjs/toolkit";
import DailyQuestionService from "../services/dailyQuestionService";
import type { DailyQuestionResponse, ApiError } from "@/api/types";
import { serializeError } from "@/utils/errorSerializer";

export const fetchDailyQuestion = createAsyncThunk<
  DailyQuestionResponse & { requestedDate: string },
  string | undefined,
  { rejectValue: ApiError }
>("dailyQuestion/fetch", async (date, { rejectWithValue }) => {
  try {
    const requestedDate = date || (new Date().toISOString().split("T")[0] as string);

    const data = await DailyQuestionService.fetchDailyQuestion(requestedDate);

    if (!data || !data.question) {
      return rejectWithValue({
        message: "Invalid question data received",
        status: 500,
      });
    }

    return { ...data, requestedDate };
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});

export const saveDailyAnswer = createAsyncThunk<
  void,
  { answer: string; questionId?: string; date?: string },
  { rejectValue: ApiError }
>("dailyQuestion/saveAnswer", async ({ answer, questionId }) => {
  try {
    await DailyQuestionService.saveAnswer(answer, questionId);
  } catch (error) {}
});
