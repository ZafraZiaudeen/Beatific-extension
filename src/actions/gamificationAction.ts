import { createAsyncThunk } from "@reduxjs/toolkit";
import GamificationApi, { type GamificationResponse } from "../api/gamificationApi";
import type { ApiError } from "@/api/types";
import GamificationService from "../services/gamificationService";

export const fetchGamification = createAsyncThunk<
  GamificationResponse,
  string | undefined,
  { rejectValue: ApiError }
>("gamification/fetch", async (date) => {
  const targetDate = date || (new Date().toISOString().split("T")[0] as string);

  try {
    const data = await GamificationApi.fetch(targetDate);
    return data;
  } catch {
    const localData = GamificationApi.getLocalData(targetDate);
    if (localData) {
      return { gamification: localData, message: "Loaded from local storage" };
    }
    return {
      gamification: GamificationService.getDefaultGamificationData(),
      message: "Using default values",
    };
  }
});

export const addPlannerPoints = createAsyncThunk<
  GamificationResponse,
  { fieldName: string; hasValue: boolean },
  { rejectValue: ApiError }
>("gamification/addPlannerPoints", async ({ fieldName, hasValue }) => {
  return await GamificationService.updatePlannerPoints(fieldName, hasValue);
});

export const addDailyQuestionPoints = createAsyncThunk<
  GamificationResponse,
  { answer: string },
  { rejectValue: ApiError }
>("gamification/addDailyQuestionPoints", async ({ answer }) => {
  return await GamificationService.updateDailyQuestionPoints(answer);
});

export const syncGamification = createAsyncThunk<
  GamificationResponse,
  void,
  { rejectValue: ApiError }
>("gamification/sync", async () => {
  const today = new Date().toISOString().split("T")[0] as string;
  const localData = GamificationApi.getLocalData(today);

  if (!localData) {
    return {
      gamification: GamificationService.getDefaultGamificationData(),
      message: "No local data to sync",
    };
  }

  try {
    const response = await GamificationApi.sync(today, localData);
    return response;
  } catch (error) {
    console.warn("Failed to sync gamification to API:", error);
    return {
      gamification: localData,
      message: "Sync failed, using local data",
    };
  }
});

export const resetDailyProgress = createAsyncThunk<
  GamificationResponse,
  void,
  { rejectValue: ApiError }
>("gamification/resetDaily", async () => {
  return await GamificationService.resetDailyProgress();
});

export const recalculateFromPlanner = createAsyncThunk<
  GamificationResponse,
  Record<string, unknown>,
  { rejectValue: ApiError }
>("gamification/recalculateFromPlanner", async (planData) => {
  return GamificationService.recalculateFromPlannerData(planData);
});
