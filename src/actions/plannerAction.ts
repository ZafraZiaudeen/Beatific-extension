import { createAsyncThunk } from "@reduxjs/toolkit";
import PlannerService from "../services/plannerService";
import type { PlannerData, PlannerResponse, ApiError } from "@/api/types";
import { serializeError } from "@/utils/errorSerializer";

export const fetchTodayPlanner = createAsyncThunk<PlannerResponse, void, { rejectValue: ApiError }>(
  "planner/fetchToday",
  async (_, { rejectWithValue }) => {
    try {
      return await PlannerService.fetchToday();
    } catch (error) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const fetchPlannerByDate = createAsyncThunk<
  PlannerResponse,
  string,
  { rejectValue: ApiError }
>("planner/fetchByDate", async (date, { rejectWithValue }) => {
  try {
    return await PlannerService.fetchByDate(date);
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});

export const savePlanner = createAsyncThunk<
  PlannerResponse,
  { date: string; planData: Partial<PlannerData> },
  { rejectValue: ApiError }
>("planner/save", async ({ date, planData }, { rejectWithValue }) => {
  try {
    return await PlannerService.save(date, planData);
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});

export const updatePlannerField = createAsyncThunk<
  PlannerResponse,
  { date: string; field: string; value: unknown },
  { rejectValue: ApiError }
>("planner/updateField", async ({ date, field, value }, { rejectWithValue }) => {
  try {
    return await PlannerService.updateField(date, field, value);
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});

export const autoSavePlanner = createAsyncThunk<
  PlannerResponse,
  { date: string; planData: Partial<PlannerData> },
  { rejectValue: ApiError }
>("planner/autoSave", async ({ date, planData }, { rejectWithValue }) => {
  try {
    return await PlannerService.autoSave(date, planData);
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});

export const syncPendingChanges = createAsyncThunk<
  { success: string[]; failed: string[] },
  void,
  { rejectValue: ApiError }
>("planner/syncPendingChanges", async (_, { rejectWithValue }) => {
  try {
    return await PlannerService.syncPendingChanges();
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});

export const initializeOfflineSync = createAsyncThunk<
  void,
  { onOnline?: () => void; onOffline?: () => void },
  { rejectValue: ApiError }
>("planner/initializeOfflineSync", async ({ onOnline, onOffline }, { rejectWithValue }) => {
  try {
    await PlannerService.initializeSync(onOnline, onOffline);
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});
