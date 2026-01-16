import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
    fetchGamification,
    addPlannerPoints,
    addDailyQuestionPoints,
    syncGamification,
    resetDailyProgress,
} from "@/actions/gamificationAction";
import type { GamificationData } from "@/api/gamificationApi";

interface GamificationState {
    points: number;
    level: number;
    streak: number;
    progress: number;
    lastActivityDate: string | null;
    dailyProgress: {
        plannerFieldsFilled: number;
        dailyQuestionAnswered: boolean;
    };
    loading: boolean;
    syncing: boolean;
    error: string | null;
    lastSyncDate: string | null;
}

const TOTAL_POINTS = 30; 

const calculateProgress = (points: number): number => {
    return Math.min((points / TOTAL_POINTS) * 100, 100);
};

const initialState: GamificationState = {
    points: 0,
    level: 1,
    streak: 0,
    progress: 0,
    lastActivityDate: null,
    dailyProgress: {
        plannerFieldsFilled: 0,
        dailyQuestionAnswered: false,
    },
    loading: false,
    syncing: false,
    error: null,
    lastSyncDate: null,
};

const gamificationSlice = createSlice({
    name: "gamification",
    initialState,
    reducers: {
        setPoints: (state, action: PayloadAction<number>) => {
            state.points = action.payload;
            state.progress = calculateProgress(action.payload);
        },
        incrementPoints: (state, action: PayloadAction<number>) => {
            state.points += action.payload;
            state.progress = calculateProgress(state.points);
        },
        setLevel: (state, action: PayloadAction<number>) => {
            state.level = action.payload;
        },
        setStreak: (state, action: PayloadAction<number>) => {
            state.streak = action.payload;
        },
        updateDailyProgress: (
            state,
            action: PayloadAction<Partial<GamificationState["dailyProgress"]>>
        ) => {
            state.dailyProgress = { ...state.dailyProgress, ...action.payload };
        },
        resetGamification: (state) => {
            Object.assign(state, initialState);
        },
        initializeFromLocalStorage: (state) => {
            const today = new Date().toISOString().split("T")[0];
            const storedData = localStorage.getItem(`gamification-data-${today}`);
            
            if (storedData) {
                try {
                    const parsed: GamificationData = JSON.parse(storedData);
                    state.points = parsed.points;
                    state.level = parsed.level;
                    state.streak = parsed.streak;
                    state.lastActivityDate = parsed.lastActivityDate;
                    state.dailyProgress = parsed.dailyProgress;
                    state.progress = calculateProgress(parsed.points);
                } catch {
                    // Keep initial state if parsing fails
                }
            } else {
                const legacyPoints = localStorage.getItem(`gamification-points-${today}`);
                if (legacyPoints) {
                    state.points = parseInt(legacyPoints, 10) || 0;
                    state.progress = calculateProgress(state.points);
                }
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchGamification.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchGamification.fulfilled, (state, action) => {
                state.loading = false;
                const { gamification } = action.payload;
                state.points = gamification.points;
                state.level = gamification.level;
                state.streak = gamification.streak;
                state.lastActivityDate = gamification.lastActivityDate;
                state.dailyProgress = gamification.dailyProgress;
                state.progress = calculateProgress(gamification.points);
                state.error = null;
            })
            .addCase(fetchGamification.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to fetch gamification data";
            })
            
            .addCase(addPlannerPoints.pending, (state) => {
                state.syncing = true;
            })
            .addCase(addPlannerPoints.fulfilled, (state, action) => {
                state.syncing = false;
                const { gamification } = action.payload;
                state.points = gamification.points;
                state.level = gamification.level;
                state.dailyProgress = gamification.dailyProgress;
                state.lastActivityDate = gamification.lastActivityDate;
                state.progress = calculateProgress(gamification.points);
            })
            .addCase(addPlannerPoints.rejected, (state, action) => {
                state.syncing = false;
                state.error = action.payload?.message || "Failed to add planner points";
            })
            
            .addCase(addDailyQuestionPoints.pending, (state) => {
                state.syncing = true;
            })
            .addCase(addDailyQuestionPoints.fulfilled, (state, action) => {
                state.syncing = false;
                const { gamification } = action.payload;
                state.points = gamification.points;
                state.level = gamification.level;
                state.dailyProgress = gamification.dailyProgress;
                state.lastActivityDate = gamification.lastActivityDate;
                state.progress = calculateProgress(gamification.points);
            })
            .addCase(addDailyQuestionPoints.rejected, (state, action) => {
                state.syncing = false;
                state.error = action.payload?.message || "Failed to add daily question points";
            })
            
            .addCase(syncGamification.pending, (state) => {
                state.syncing = true;
            })
            .addCase(syncGamification.fulfilled, (state, action) => {
                state.syncing = false;
                const { gamification } = action.payload;
                state.points = gamification.points;
                state.level = gamification.level;
                state.streak = gamification.streak;
                state.lastActivityDate = gamification.lastActivityDate;
                state.dailyProgress = gamification.dailyProgress;
                state.progress = calculateProgress(gamification.points);
                state.lastSyncDate = new Date().toISOString();
            })
            .addCase(syncGamification.rejected, (state, action) => {
                state.syncing = false;
                state.error = action.payload?.message || "Failed to sync gamification data";
            })
            
            .addCase(resetDailyProgress.fulfilled, (state, action) => {
                const { gamification } = action.payload;
                state.points = gamification.points;
                state.level = gamification.level;
                state.dailyProgress = gamification.dailyProgress;
                state.progress = 0;
            });
    },
});

export const {
    setPoints,
    incrementPoints,
    setLevel,
    setStreak,
    updateDailyProgress,
    resetGamification,
    initializeFromLocalStorage,
} = gamificationSlice.actions;

export default gamificationSlice.reducer;
