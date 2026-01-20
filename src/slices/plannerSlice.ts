import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
    fetchTodayPlanner,
    fetchPlannerByDate,
    savePlanner,
    updatePlannerField,
    autoSavePlanner,
} from "@/actions/plannerAction";
import type { PlannerData, PlannerToggles, PlannerTodo, PlannerMeal } from "@/api/types";
import { monthNames, type MonthName } from "@/constants/dates";

const STORAGE_KEYS = {
    TOGGLES: "plannerToggles",
    THEME: "plannerTheme",
} as const;

const INITIAL_PLAN_DATA: PlannerData = {
    date: new Date().toISOString().split("T")[0] as string,
    mainThreeTodo: [
        { _id: "1", text: "", checked: false },
        { _id: "2", text: "", checked: false },
        { _id: "3", text: "", checked: false },
    ],
    dailyToDo: [
        { _id: "1", text: "", checked: false },
        { _id: "2", text: "", checked: false },
        { _id: "3", text: "", checked: false },
    ],
    excitedAbout: "",
    sleep: { hours: "", mood: "" },
    dreamsJournal: "",
    breakfast: [{ meal: "", calories: "" }],
    lunch: [{ meal: "", calories: "" }],
    dinner: [{ meal: "", calories: "" }],
    waterLevel: 0,
    exercise: false,
    meditation: false,
    relaxation: false,
    happyScale: "",
    happyMoment: "",
    gratefulFor: "",
    dailyQuestion: {
        question: "",
        answer: "",
    },
};

const DEFAULT_TOGGLES: PlannerToggles = {
    excitedAbout: { value: true },
    sleep: { value: true },
    sleepMood: { value: true },
    dreamsJournal: { value: true },
    mainThreeTodo: { value: true },
    dailyTodo: { value: true },
    breakfast: { value: true },
    lunch: { value: true },
    dinner: { value: true },
    water: { value: true },
    exercise: { value: true },
    meditaion: { value: true },
    relaxation: { value: true },
    todayHappyScale: { value: true },
    todayHappyMoment: { value: true },
    todayQuestion: { value: true },
    tonightGrateful: { value: true },
};

interface PlannerSliceState {
    planData: PlannerData;
    plannerToggles: PlannerToggles;
    selectedTheme: string;
    currentDate: {
        day: number;
        month: string;
        year: number;
    };
    isToday: boolean;
    loading: boolean;
    saving: boolean;
    error: string | null;
    lastSyncDate: string | null;
}

const today = new Date();
const initialState: PlannerSliceState = {
    planData: INITIAL_PLAN_DATA,
    plannerToggles: DEFAULT_TOGGLES,
    selectedTheme: "white",
    currentDate: {
        day: today.getDate(),
        month: monthNames[today.getMonth()] as string,
        year: today.getFullYear(),
    },
    isToday: true,
    loading: false,
    saving: false,
    error: null,
    lastSyncDate: null,
};

const plannerSlice = createSlice({
    name: "planner",
    initialState,
    reducers: {
        initializePlanner: (state) => {
            const savedToggles = localStorage.getItem(STORAGE_KEYS.TOGGLES);
            if (savedToggles) {
                try {
                    state.plannerToggles = JSON.parse(savedToggles);
                } catch {
                    state.plannerToggles = DEFAULT_TOGGLES;
                }
            }

            const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
            if (savedTheme) {
                state.selectedTheme = savedTheme;
            }

            const todayDate = new Date().toISOString().split("T")[0];
            const savedPlanData = localStorage.getItem(`planner_${todayDate}`);
            if (savedPlanData) {
                try {
                    state.planData = JSON.parse(savedPlanData);
                } catch {
                    state.planData = INITIAL_PLAN_DATA;
                }
            }
        },

        setPlanData: (state, action: PayloadAction<PlannerData>) => {
            state.planData = action.payload;
        },

        updatePlanDataField: (
            state,
            action: PayloadAction<{ field: keyof PlannerData; value: unknown }>
        ) => {
            const { field, value } = action.payload;
            (state.planData as Record<string, unknown>)[field] = value;

            const dateStr = state.planData.date;
            localStorage.setItem(`planner_${dateStr}`, JSON.stringify(state.planData));
        },

        updateMainThreeTodo: (
            state,
            action: PayloadAction<{ index: number; todo: Partial<PlannerTodo> }>
        ) => {
            const { index, todo } = action.payload;
            if (state.planData.mainThreeTodo[index]) {
                state.planData.mainThreeTodo[index] = {
                    ...state.planData.mainThreeTodo[index],
                    ...todo,
                };
            }
            const dateStr = state.planData.date;
            localStorage.setItem(`planner_${dateStr}`, JSON.stringify(state.planData));
        },

        updateDailyTodo: (
            state,
            action: PayloadAction<{ index: number; todo: Partial<PlannerTodo> }>
        ) => {
            const { index, todo } = action.payload;
            if (state.planData.dailyToDo[index]) {
                state.planData.dailyToDo[index] = {
                    ...state.planData.dailyToDo[index],
                    ...todo,
                };
            }
            const dateStr = state.planData.date;
            localStorage.setItem(`planner_${dateStr}`, JSON.stringify(state.planData));
        },

        addDailyTodo: (state) => {
            const newId = String(state.planData.dailyToDo.length + 1);
            state.planData.dailyToDo.push({ _id: newId, text: "", checked: false });
        },

        removeDailyTodo: (state, action: PayloadAction<number>) => {
            state.planData.dailyToDo.splice(action.payload, 1);
        },

        updateMeal: (
            state,
            action: PayloadAction<{
                mealType: "breakfast" | "lunch" | "dinner";
                index: number;
                meal: Partial<PlannerMeal>;
            }>
        ) => {
            const { mealType, index, meal } = action.payload;
            if (state.planData[mealType][index]) {
                state.planData[mealType][index] = {
                    ...state.planData[mealType][index],
                    ...meal,
                };
            }
            const dateStr = state.planData.date;
            localStorage.setItem(`planner_${dateStr}`, JSON.stringify(state.planData));
        },

        addMealItem: (
            state,
            action: PayloadAction<"breakfast" | "lunch" | "dinner">
        ) => {
            state.planData[action.payload].push({ meal: "", calories: "" });
        },

        removeMealItem: (
            state,
            action: PayloadAction<{ mealType: "breakfast" | "lunch" | "dinner"; index: number }>
        ) => {
            const { mealType, index } = action.payload;
            state.planData[mealType].splice(index, 1);
        },

        setWaterLevel: (state, action: PayloadAction<number>) => {
            state.planData.waterLevel = action.payload;
            const dateStr = state.planData.date;
            localStorage.setItem(`planner_${dateStr}`, JSON.stringify(state.planData));
        },

        toggleActivity: (
            state,
            action: PayloadAction<"exercise" | "meditation" | "relaxation">
        ) => {
            state.planData[action.payload] = !state.planData[action.payload];
            const dateStr = state.planData.date;
            localStorage.setItem(`planner_${dateStr}`, JSON.stringify(state.planData));
        },

        updatePlannerToggles: (
            state,
            action: PayloadAction<Partial<PlannerToggles>>
        ) => {
            state.plannerToggles = { ...state.plannerToggles, ...action.payload };
            localStorage.setItem(STORAGE_KEYS.TOGGLES, JSON.stringify(state.plannerToggles));
        },

        syncPlannerTogglesFromSettings: (
            state,
            action: PayloadAction<Record<string, { text: string; value: boolean }>>
        ) => {
            const settingsToggles = action.payload;
            const updatedToggles: PlannerToggles = { ...state.plannerToggles };

            (Object.keys(settingsToggles) as Array<keyof PlannerToggles>).forEach((key) => {
                if (key in updatedToggles && settingsToggles[key]) {
                    updatedToggles[key] = { value: settingsToggles[key].value };
                }
            });

            state.plannerToggles = updatedToggles;

        },

        setSelectedTheme: (state, action: PayloadAction<string>) => {
            state.selectedTheme = action.payload;
            localStorage.setItem(STORAGE_KEYS.THEME, action.payload);
        },

        setCurrentDate: (
            state,
            action: PayloadAction<{ day: number; month: string; year: number }>
        ) => {
            state.currentDate = action.payload;
            const todayNow = new Date();
            const monthIndex = Array.from(monthNames).indexOf(action.payload.month as MonthName);
            const selectedDate = new Date(action.payload.year, monthIndex, action.payload.day);
            state.isToday =
                selectedDate.toDateString() === todayNow.toDateString();
        },

        goToToday: (state) => {
            const now = new Date();
            state.currentDate = {
                day: now.getDate(),
                month: monthNames[now.getMonth()] as string,
                year: now.getFullYear(),
            };
            state.isToday = true;
        },

        clearError: (state) => {
            state.error = null;
        },

        resetPlannerData: (state) => {
            state.planData = {
                ...INITIAL_PLAN_DATA,
                date: state.planData.date,
            };
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchTodayPlanner.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchTodayPlanner.fulfilled, (state, action) => {
                state.loading = false;
                state.planData = action.payload.planner;
                state.error = null;
                state.lastSyncDate = new Date().toISOString();

                // Sync with local storage so API layer has access to current data
                const dateStr = action.payload.planner.date;
                if (dateStr) {
                    localStorage.setItem(`planner_${dateStr}`, JSON.stringify(action.payload.planner));
                }
            })
            .addCase(fetchTodayPlanner.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to fetch planner";
            });

        builder
            .addCase(fetchPlannerByDate.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchPlannerByDate.fulfilled, (state, action) => {
                state.loading = false;
                state.planData = action.payload.planner;
                state.error = null;
                state.lastSyncDate = new Date().toISOString();

                // Sync with local storage so API layer has access to current data
                const dateStr = action.payload.planner.date;
                if (dateStr) {
                    localStorage.setItem(`planner_${dateStr}`, JSON.stringify(action.payload.planner));
                }
            })
            .addCase(fetchPlannerByDate.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to fetch planner";
                // Keep existing data or use initial data
                if (!state.planData.date) {
                    state.planData = INITIAL_PLAN_DATA;
                }
            });

        builder
            .addCase(savePlanner.pending, (state) => {
                state.saving = true;
                state.error = null;
            })
            .addCase(savePlanner.fulfilled, (state, action) => {
                state.saving = false;
                // Don't overwrite planData - keep local state to prevent losing user changes
                // Only update lastSyncDate to track successful sync
                state.error = null;
                state.lastSyncDate = new Date().toISOString();
                
                // Sync localStorage with the confirmed saved data
                const dateStr = action.payload.planner.date;
                if (dateStr) {
                    localStorage.setItem(`planner_${dateStr}`, JSON.stringify(state.planData));
                }
            })
            .addCase(savePlanner.rejected, (state, action) => {
                state.saving = false;
                state.error = action.payload?.message || "Failed to save planner";
                console.error("Failed to save planner to database:", action.payload);
            });

        builder
            .addCase(updatePlannerField.pending, (state) => {
                state.saving = true;
            })
            .addCase(updatePlannerField.fulfilled, (state) => {
                state.saving = false;
                // Don't overwrite planData - keep local state to prevent losing user changes
                state.lastSyncDate = new Date().toISOString();
            })
            .addCase(updatePlannerField.rejected, (state, action) => {
                state.saving = false;
                console.error("Field update sync failed:", action.payload?.message);
            });

        builder
            .addCase(autoSavePlanner.pending, (state) => {
                state.saving = true;
            })
            .addCase(autoSavePlanner.fulfilled, (state) => {
                state.saving = false;
                // Don't overwrite planData - keep local state to prevent losing user changes
                state.lastSyncDate = new Date().toISOString();
            })
            .addCase(autoSavePlanner.rejected, (state, action) => {
                state.saving = false;
                console.error("Auto-save failed:", action.payload);
            });
    },
});

export const {
    initializePlanner,
    setPlanData,
    updatePlanDataField,
    updateMainThreeTodo,
    updateDailyTodo,
    addDailyTodo,
    removeDailyTodo,
    updateMeal,
    addMealItem,
    removeMealItem,
    setWaterLevel,
    toggleActivity,
    updatePlannerToggles,
    syncPlannerTogglesFromSettings,
    setSelectedTheme,
    setCurrentDate,
    goToToday,
    clearError,
    resetPlannerData,
} = plannerSlice.actions;

export default plannerSlice.reducer;
