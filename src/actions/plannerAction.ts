import { createAsyncThunk } from "@reduxjs/toolkit";
import PlannerApi from "../api/plannerApi";
import type { PlannerData, PlannerResponse, ApiError } from "@/api/types";
import { serializeError } from "@/utils/errorSerializer";

export const fetchTodayPlanner = createAsyncThunk<
    PlannerResponse,
    void,
    { rejectValue: ApiError }
>("planner/fetchToday", async (_, { rejectWithValue }) => {
    try {
        const data = await PlannerApi.fetchToday();
        return data;
    } catch (error) {
        const today = new Date().toISOString().split("T")[0] as string;
        const localData = PlannerApi.getLocalData(today);
        if (localData) {
            return { planner: localData, message: "Loaded from local storage" };
        }
        return rejectWithValue(serializeError(error));
    }
});

export const fetchPlannerByDate = createAsyncThunk<
    PlannerResponse,
    string,
    { rejectValue: ApiError }
>("planner/fetchByDate", async (date, { rejectWithValue }) => {
    try {
        const data = await PlannerApi.fetchByDate(date);
        return data;
    } catch (error) {
        const localData = PlannerApi.getLocalData(date);
        if (localData) {
            return { planner: localData, message: "Loaded from local storage" };
        }
        return rejectWithValue(serializeError(error));
    }
});


export const savePlanner = createAsyncThunk<
    PlannerResponse,
    { date: string; planData: Partial<PlannerData> },
    { rejectValue: ApiError }
>("planner/save", async ({ date, planData }, { rejectWithValue }) => {
    try {
        const existingLocal = PlannerApi.getLocalData(date);
        const mergedData = { ...existingLocal, ...planData, date } as PlannerData;
        PlannerApi.saveLocalData(date, mergedData);

        const data = await PlannerApi.save(date, planData);
        return data;
    } catch (error) {
        console.warn("Failed to sync planner to API, saved locally:", error);
        const localData = PlannerApi.getLocalData(date);
        if (localData) {
            return { planner: localData, message: "Saved locally (offline)" };
        }
        return rejectWithValue(serializeError(error));
    }
});


export const updatePlannerField = createAsyncThunk<
    PlannerResponse,
    { date: string; field: string; value: unknown },
    { rejectValue: ApiError }
>("planner/updateField", async ({ date, field, value }, { rejectWithValue }) => {
    try {
        const existingLocal = PlannerApi.getLocalData(date) || {} as PlannerData;
        Object.assign(existingLocal, { [field]: value });
        PlannerApi.saveLocalData(date, existingLocal);

        const data = await PlannerApi.updateField(date, field, value);
        return data;
    } catch (error) {
        console.warn("Failed to sync field update to API, saved locally:", error);
        const localData = PlannerApi.getLocalData(date);
        if (localData) {
            return { planner: localData, message: "Updated locally (offline)" };
        }
        return rejectWithValue(serializeError(error));
    }
});

export const autoSavePlanner = createAsyncThunk<
    PlannerResponse,
    { date: string; planData: Partial<PlannerData> },
    { rejectValue: ApiError }
>("planner/autoSave", async ({ date, planData }, { rejectWithValue }) => {
    try {
        const existingLocal = PlannerApi.getLocalData(date);
        const mergedData = { ...existingLocal, ...planData, date } as PlannerData;
        PlannerApi.saveLocalData(date, mergedData);

        const data = await PlannerApi.save(date, planData);
        return data;
    } catch (error) {
        console.warn("Auto-save to API failed, data preserved locally");
        const localData = PlannerApi.getLocalData(date);
        if (localData) {
            return { planner: localData, message: "Auto-saved locally" };
        }
        return rejectWithValue(serializeError(error));
    }
});
