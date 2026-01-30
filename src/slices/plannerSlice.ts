import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  fetchTodayPlanner,
  fetchPlannerByDate,
  savePlanner,
  updatePlannerField,
  autoSavePlanner,
  syncPendingChanges,
} from "@/actions/plannerAction";
import type { PlannerData, PlannerToggles, PlannerTodo, PlannerMeal } from "@/api/types";
import { monthNames, type MonthName } from "@/constants/dates";
import {
  saveFieldTimestamp,
  normalizeDate,
  getFieldTimestamps,
  mergeServerAndLocalData,
} from "@/utils/offlineSync";

const STORAGE_KEYS = {
  TOGGLES: "plannerToggles",
  THEME: "plannerTheme",
} as const;

const generateUniqueId = (): string => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const createInitialPlanData = (): PlannerData => ({
  date: new Date().toISOString().split("T")[0] as string,
  mainThreeTodo: [
    { _id: `main_1_${generateUniqueId()}`, text: "", checked: false },
    { _id: `main_2_${generateUniqueId()}`, text: "", checked: false },
    { _id: `main_3_${generateUniqueId()}`, text: "", checked: false },
  ],
  dailyToDo: [
    { _id: `daily_1_${generateUniqueId()}`, text: "", checked: false },
    { _id: `daily_2_${generateUniqueId()}`, text: "", checked: false },
    { _id: `daily_3_${generateUniqueId()}`, text: "", checked: false },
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
  happyScale: 0,
  happyMoment: "",
  gratefulFor: "",
  dailyQuestion: {
    question: "",
    answer: "",
  },
});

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
  isOffline: boolean;
  pendingChangesCount: number;
  syncStatus: "idle" | "syncing" | "success" | "failed";
  syncError: string | null;
}

const today = new Date();
const initialState: PlannerSliceState = {
  planData: createInitialPlanData(),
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
  isOffline: !navigator.onLine,
  pendingChangesCount: 0,
  syncStatus: "idle",
  syncError: null,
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
          state.planData = createInitialPlanData();
        }
      }

      state.isOffline = !navigator.onLine;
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
      const normalizedDateStr = normalizeDate(dateStr);
      localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(state.planData));

      saveFieldTimestamp(normalizedDateStr, field as string);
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
      const normalizedDateStr = normalizeDate(state.planData.date);
      localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(state.planData));

      saveFieldTimestamp(normalizedDateStr, "mainThreeTodo");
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
      const normalizedDateStr = normalizeDate(state.planData.date);
      localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(state.planData));

      saveFieldTimestamp(normalizedDateStr, "dailyToDo");
    },

    addDailyTodo: (state) => {
      const newId = `daily_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      state.planData.dailyToDo.push({ _id: newId, text: "", checked: false });
      const normalizedDateStr = normalizeDate(state.planData.date);
      localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(state.planData));
      saveFieldTimestamp(normalizedDateStr, "dailyToDo");
    },

    removeDailyTodo: (state, action: PayloadAction<number>) => {
      state.planData.dailyToDo.splice(action.payload, 1);

      const normalizedDateStr = normalizeDate(state.planData.date);
      localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(state.planData));
      saveFieldTimestamp(normalizedDateStr, "dailyToDo");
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
      if ((state.planData[mealType] as PlannerMeal[])[index]) {
        (state.planData[mealType] as PlannerMeal[])[index] = {
          ...(state.planData[mealType] as PlannerMeal[])[index],
          ...meal,
        };
      }
      const normalizedDateStr = normalizeDate(state.planData.date);
      localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(state.planData));

      saveFieldTimestamp(normalizedDateStr, mealType);
    },

    addMealItem: (state, action: PayloadAction<"breakfast" | "lunch" | "dinner">) => {
      (state.planData[action.payload] as PlannerMeal[]).push({
        meal: "",
        calories: "",
      });

      const normalizedDateStr = normalizeDate(state.planData.date);
      localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(state.planData));
      saveFieldTimestamp(normalizedDateStr, action.payload);
    },

    removeMealItem: (
      state,
      action: PayloadAction<{
        mealType: "breakfast" | "lunch" | "dinner";
        index: number;
      }>
    ) => {
      const { mealType, index } = action.payload;
      (state.planData[mealType] as PlannerMeal[]).splice(index, 1);

      const normalizedDateStr = normalizeDate(state.planData.date);
      localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(state.planData));
      saveFieldTimestamp(normalizedDateStr, mealType);
    },

    setWaterLevel: (state, action: PayloadAction<number>) => {
      state.planData.waterLevel = action.payload;
      const normalizedDateStr = normalizeDate(state.planData.date);
      localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(state.planData));

      saveFieldTimestamp(normalizedDateStr, "waterLevel");
    },

    toggleActivity: (state, action: PayloadAction<"exercise" | "meditation" | "relaxation">) => {
      state.planData[action.payload] = !state.planData[action.payload];
      const normalizedDateStr = normalizeDate(state.planData.date);
      localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(state.planData));

      saveFieldTimestamp(normalizedDateStr, action.payload);
    },

    updatePlannerToggles: (state, action: PayloadAction<Partial<PlannerToggles>>) => {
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
      state.isToday = selectedDate.toDateString() === todayNow.toDateString();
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
      state.syncError = null;
    },

    resetPlannerData: (state) => {
      const initialData = createInitialPlanData();
      state.planData = {
        ...initialData,
        date: state.planData.date,
      };
    },

    setOfflineStatus: (state, action: PayloadAction<boolean>) => {
      state.isOffline = action.payload;
    },

    setPendingChangesCount: (state, action: PayloadAction<number>) => {
      state.pendingChangesCount = action.payload;
    },

    clearSyncStatus: (state) => {
      state.syncStatus = "idle";
      state.syncError = null;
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
        state.error = null;
        state.lastSyncDate = new Date().toISOString();

        const serverData = action.payload.planner;
        const dateStr = serverData.date;
        const normalizedDateStr = dateStr
          ? normalizeDate(dateStr)
          : normalizeDate(new Date().toISOString().split("T")[0] as string);

        const localDataStr = localStorage.getItem(`planner_${normalizedDateStr}`);
        const localData = localDataStr ? (JSON.parse(localDataStr) as PlannerData) : null;
        const fieldTimestamps = getFieldTimestamps(normalizedDateStr);

        const serverTimestamp = serverData.updatedAt
          ? new Date(serverData.updatedAt as unknown as string).getTime()
          : Date.now() - 1000;

        if (localData && Object.keys(fieldTimestamps).length > 0) {
          const mergedData = mergeServerAndLocalData(
            serverData,
            localData,
            serverTimestamp,
            fieldTimestamps
          );
          state.planData = mergedData;
          localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(mergedData));
        } else {
          state.planData = serverData;
          if (dateStr) {
            localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(serverData));
          }
        }
      })
      .addCase(fetchTodayPlanner.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch planner";
      });

    builder
      .addCase(fetchPlannerByDate.pending, (state, action) => {
        state.loading = true;
        state.error = null;

        const requestedDate = action.meta.arg;
        const initialData = createInitialPlanData();
        state.planData = {
          ...initialData,
          date: requestedDate,
        };
      })
      .addCase(fetchPlannerByDate.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.lastSyncDate = new Date().toISOString();

        const serverData = action.payload.planner;
        const dateStr = serverData.date;
        const normalizedDateStr = dateStr ? normalizeDate(dateStr) : normalizeDate(action.meta.arg);

        const localDataStr = localStorage.getItem(`planner_${normalizedDateStr}`);
        const localData = localDataStr ? (JSON.parse(localDataStr) as PlannerData) : null;
        const fieldTimestamps = getFieldTimestamps(normalizedDateStr);

        const serverTimestamp = serverData.updatedAt
          ? new Date(serverData.updatedAt as unknown as string).getTime()
          : Date.now() - 1000;

        if (localData && Object.keys(fieldTimestamps).length > 0) {
          const mergedData = mergeServerAndLocalData(
            serverData,
            localData,
            serverTimestamp,
            fieldTimestamps
          );
          state.planData = mergedData;
          localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(mergedData));
        } else {
          state.planData = serverData;
          if (dateStr) {
            localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(serverData));
          }
        }
      })
      .addCase(fetchPlannerByDate.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch planner";

        const requestedDate = action.meta.arg;
        const initialData = createInitialPlanData();
        state.planData = {
          ...initialData,
          date: requestedDate,
        };
      });

    builder
      .addCase(savePlanner.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(savePlanner.fulfilled, (state, action) => {
        state.saving = false;
        state.error = null;
        state.lastSyncDate = new Date().toISOString();

        const dateStr = action.payload.planner.date;
        if (dateStr) {
          const normalizedDateStr = normalizeDate(dateStr);
          localStorage.setItem(`planner_${normalizedDateStr}`, JSON.stringify(state.planData));
        }
      })
      .addCase(savePlanner.rejected, (state, action) => {
        state.saving = false;
        if (action.payload?.status !== 401) {
          state.error = action.payload?.message || "Failed to save planner";
        }
        console.error("Failed to save planner to database:", action.payload);
      });

    builder
      .addCase(updatePlannerField.pending, (state) => {
        state.saving = true;
      })
      .addCase(updatePlannerField.fulfilled, (state) => {
        state.saving = false;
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
        state.lastSyncDate = new Date().toISOString();
      })
      .addCase(autoSavePlanner.rejected, (state, action) => {
        state.saving = false;
        console.error("Auto-save failed:", action.payload);
      });

    builder
      .addCase(syncPendingChanges.pending, (state) => {
        state.syncStatus = "syncing";
        state.syncError = null;
      })
      .addCase(syncPendingChanges.fulfilled, (state, action) => {
        state.syncStatus = action.payload.failed.length > 0 ? "failed" : "success";
        state.pendingChangesCount = action.payload.failed.length;
        state.lastSyncDate = new Date().toISOString();

        if (action.payload.failed.length > 0) {
          state.syncError = `Failed to sync ${action.payload.failed.length} item(s)`;
        }
      })
      .addCase(syncPendingChanges.rejected, (state, action) => {
        state.syncStatus = "failed";
        state.syncError = action.payload?.message || "Sync failed";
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
  setOfflineStatus,
  setPendingChangesCount,
  clearSyncStatus,
} = plannerSlice.actions;

export default plannerSlice.reducer;
