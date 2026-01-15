import { createAsyncThunk } from "@reduxjs/toolkit";
import {
    fetchGamificationApi,
    updateGamificationPointsApi,
    syncGamificationApi,
    getLocalGamificationData,
    saveLocalGamificationData,
    type GamificationData,
    type GamificationResponse,
} from "../api/gamificationApi";
import type { ApiError } from "@/api/types";

const getDefaultGamificationData = (): GamificationData => ({
    points: 0,
    level: 1,
    streak: 0,
    lastActivityDate: null,
    dailyProgress: {
        plannerFieldsFilled: 0,
        dailyQuestionAnswered: false,
    },
});

export const fetchGamification = createAsyncThunk<
    GamificationResponse,
    string | undefined,
    { rejectValue: ApiError }
>("gamification/fetch", async (date) => {
    const targetDate = date || new Date().toISOString().split("T")[0] as string;
    
    try {
        const data = await fetchGamificationApi(targetDate);
        return data;
    } catch {
        // Fallback to local storage
        const localData = getLocalGamificationData(targetDate);
        if (localData) {
            return { gamification: localData, message: "Loaded from local storage" };
        }
        // Return default data if nothing exists
        return {
            gamification: getDefaultGamificationData(),
            message: "Using default values",
        };
    }
});

export const addPlannerPoints = createAsyncThunk<
    GamificationResponse,
    { fieldName: string; hasValue: boolean },
    { rejectValue: ApiError }
>("gamification/addPlannerPoints", async ({ hasValue }) => {
    const today = new Date().toISOString().split("T")[0] as string;
    
    let currentData = getLocalGamificationData(today) || getDefaultGamificationData();
    const pointsToAdd = hasValue ? 1 : 0;
    
    if (pointsToAdd > 0) {
        currentData = {
            ...currentData,
            points: currentData.points + pointsToAdd,
            lastActivityDate: today,
            dailyProgress: {
                ...currentData.dailyProgress,
                plannerFieldsFilled: currentData.dailyProgress.plannerFieldsFilled + 1,
            },
        };
        
        currentData.level = calculateLevel(currentData.points);
        
        saveLocalGamificationData(today, currentData);
        
        window.dispatchEvent(new CustomEvent("togglesSaved"));
    }
    
    try {
        const response = await updateGamificationPointsApi({
            points: pointsToAdd,
            source: "planner",
            date: today,
        });
        return response;
    } catch (error) {
        console.warn("Failed to sync planner points to API, saved locally:", error);
        return { gamification: currentData, message: "Saved locally (offline)" };
    }
});

export const addDailyQuestionPoints = createAsyncThunk<
    GamificationResponse,
    { answer: string },
    { rejectValue: ApiError }
>("gamification/addDailyQuestionPoints", async ({ answer }) => {
    const today = new Date().toISOString().split("T")[0] as string;
    
    let currentData = getLocalGamificationData(today) || getDefaultGamificationData();
    
    const shouldAwardPoints = answer.trim().length > 0 && !currentData.dailyProgress.dailyQuestionAnswered;
    const pointsToAdd = shouldAwardPoints ? 3 : 0; 
    
    if (pointsToAdd > 0) {
        currentData = {
            ...currentData,
            points: currentData.points + pointsToAdd,
            lastActivityDate: today,
            dailyProgress: {
                ...currentData.dailyProgress,
                dailyQuestionAnswered: true,
            },
        };
        
        currentData.level = calculateLevel(currentData.points);
        
        saveLocalGamificationData(today, currentData);
        
        window.dispatchEvent(new CustomEvent("togglesSaved"));
    }
    
    try {
        const response = await updateGamificationPointsApi({
            points: pointsToAdd,
            source: "dailyQuestion",
            date: today,
        });
        return response;
    } catch (error) {
        console.warn("Failed to sync daily question points to API, saved locally:", error);
        return { gamification: currentData, message: "Saved locally (offline)" };
    }
});

export const syncGamification = createAsyncThunk<
    GamificationResponse,
    void,
    { rejectValue: ApiError }
>("gamification/sync", async () => {
    const today = new Date().toISOString().split("T")[0] as string;
    const localData = getLocalGamificationData(today);
    
    if (!localData) {
        return {
            gamification: getDefaultGamificationData(),
            message: "No local data to sync",
        };
    }
    
    try {
        const response = await syncGamificationApi(today, localData);
        return response;
    } catch (error) {
        console.warn("Failed to sync gamification to API:", error);
        return { gamification: localData, message: "Sync failed, using local data" };
    }
});

export const resetDailyProgress = createAsyncThunk<
    GamificationResponse,
    void,
    { rejectValue: ApiError }
>("gamification/resetDaily", async () => {
    const today = new Date().toISOString().split("T")[0] as string;
    
    const defaultData = getDefaultGamificationData();
    saveLocalGamificationData(today, defaultData);
    
    return { gamification: defaultData, message: "Daily progress reset" };
});

function calculateLevel(points: number): number {
    const total = 30; // Max points per day
    const progress = (points / total) * 100;
    
    if (progress >= 83) return 6;
    if (progress >= 66.4) return 5;
    if (progress >= 49.8) return 4;
    if (progress >= 33.2) return 3;
    if (progress >= 16.6) return 2;
    return 1;
}
