import { createAsyncThunk } from "@reduxjs/toolkit";
import {
    fetchPlannerByDateApi,
    fetchTodayPlannerApi,
    savePlannerApi,
    updatePlannerFieldApi,
    getLocalPlannerData,
    saveLocalPlannerData,
} from "../api/plannerApi";
import type { PlannerData, PlannerResponse, ApiError } from "@/api/types";

const serializeError = (error: unknown): ApiError => {
    if (error && typeof error === 'object' && 'message' in error && 'status' in error) {
        return error as ApiError;
    }
    if (error instanceof Error) {
        return { message: error.message, status: 500 };
    }
    return { message: 'An unknown error occurred', status: 500 };
};


export const fetchTodayPlanner = createAsyncThunk<
    PlannerResponse,
    void,
    { rejectValue: ApiError }
>("planner/fetchToday", async (_, { rejectWithValue }) => {
    try {
        const data = await fetchTodayPlannerApi();
        return data;
    } catch (error) {
       const today = new Date().toISOString().split("T")[0] as string;
        const localData = getLocalPlannerData(today);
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
        const data = await fetchPlannerByDateApi(date);
        return data;
    } catch (error) {
        const localData = getLocalPlannerData(date);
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
        const existingLocal = getLocalPlannerData(date);
        const mergedData = { ...existingLocal, ...planData, date } as PlannerData;
        saveLocalPlannerData(date, mergedData);

        const data = await savePlannerApi(date, planData);
        return data;
    } catch (error) {
        console.warn("Failed to sync planner to API, saved locally:", error);
        const localData = getLocalPlannerData(date);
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
        const existingLocal = getLocalPlannerData(date) || {} as PlannerData;
        Object.assign(existingLocal, { [field]: value });
        saveLocalPlannerData(date, existingLocal);

        const data = await updatePlannerFieldApi(date, field, value);
        return data;
    } catch (error) {
        console.warn("Failed to sync field update to API, saved locally:", error);
        const localData = getLocalPlannerData(date);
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
        const existingLocal = getLocalPlannerData(date);
        const mergedData = { ...existingLocal, ...planData, date } as PlannerData;
        saveLocalPlannerData(date, mergedData);

        const data = await savePlannerApi(date, planData);
        return data;
    } catch (error) {
        console.warn("Auto-save to API failed, data preserved locally");
        const localData = getLocalPlannerData(date);
        if (localData) {
            return { planner: localData, message: "Auto-saved locally" };
        }
        return rejectWithValue(serializeError(error));
    }
});
