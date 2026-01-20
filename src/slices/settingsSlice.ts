import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { coverColors } from "@/constants/coverColors";

export interface PlannerToggleValue {
  text: string;
  value: boolean;
}

export interface PlannerToggles {
  excitedAbout: PlannerToggleValue;
  sleep: PlannerToggleValue;
  sleepMood: PlannerToggleValue;
  mainThreeTodo: PlannerToggleValue;
  dailyTodo: PlannerToggleValue;
  calories: PlannerToggleValue;
  breakfast: PlannerToggleValue;
  lunch: PlannerToggleValue;
  dinner: PlannerToggleValue;
  water: PlannerToggleValue;
  exercise: PlannerToggleValue;
  meditaion: PlannerToggleValue;
  relaxation: PlannerToggleValue;
  todayHappyScale: PlannerToggleValue;
  todayHappyMoment: PlannerToggleValue;
  todayQuestion: PlannerToggleValue;
}

interface SettingsState {
  displayTime: boolean;
  displayWeather: boolean;
  displayQuestion: boolean;
  displayCalories: boolean;
  twentyFourHours: boolean;
  quoteOrBible: string;
  gamification: boolean;
  autoPushToTomorrow: boolean;
  plannerCover: boolean;
  coverColor: string;
  springIndex: number;

  plannerToggles: PlannerToggles;
}

const getLocalStorageBoolean = (key: string, defaultValue: boolean): boolean => {
  try {
    const stored = localStorage.getItem(key);
    return stored !== null ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const getLocalStorageString = (key: string, defaultValue: string): string => {
  return localStorage.getItem(key) || defaultValue;
};

const getDefaultPlannerToggles = (): PlannerToggles => {
  try {
    const stored = localStorage.getItem("plannerToggles");
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // Fall through to default
  }

  return {
    excitedAbout: { text: "Grateful For", value: true },
    sleep: { text: "Sleep", value: true },
    sleepMood: { text: "Sleep Mood", value: true },
    mainThreeTodo: { text: "Main Three Todo", value: true },
    dailyTodo: { text: "Daily To do", value: true },
    calories: { text: "Calories", value: true },
    breakfast: { text: "Breakfast", value: true },
    lunch: { text: "Lunch", value: true },
    dinner: { text: "Dinner", value: true },
    water: { text: "Water", value: true },
    exercise: { text: "Exercise", value: true },
    meditaion: { text: "Meditation", value: true },
    relaxation: { text: "Relaxation", value: true },
    todayHappyScale: { text: "Today Happy Scale", value: true },
    todayHappyMoment: { text: "Today Happy Moment", value: true },
    todayQuestion: { text: "Today Question", value: true },
  };
};

const initialState: SettingsState = {
  displayTime: getLocalStorageBoolean("showTime", true),
  displayWeather: getLocalStorageBoolean("showWeather", true),
  displayQuestion: getLocalStorageBoolean("showQuestion", true),
  displayCalories: getLocalStorageBoolean("showCalories", true),
  twentyFourHours: getLocalStorageBoolean("twentyFourHours", true),
  quoteOrBible: getLocalStorageString("showQuoteOrBible", "quote"),
  gamification: getLocalStorageBoolean("gamification", true),
  autoPushToTomorrow: getLocalStorageBoolean("autoPushToTomorrow", true),
  plannerCover: getLocalStorageBoolean("plannerCover", true),
  coverColor: getLocalStorageString("coverColor", coverColors[0]),
  springIndex: parseInt(getLocalStorageString("spring", "0")),
  plannerToggles: getDefaultPlannerToggles(),
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setDisplayTime: (state, action: PayloadAction<boolean>) => {
      state.displayTime = action.payload;
      localStorage.setItem("showTime", JSON.stringify(action.payload));
    },
    setDisplayWeather: (state, action: PayloadAction<boolean>) => {
      state.displayWeather = action.payload;
      localStorage.setItem("showWeather", JSON.stringify(action.payload));
    },
    setDisplayQuestion: (state, action: PayloadAction<boolean>) => {
      state.displayQuestion = action.payload;
      localStorage.setItem("showQuestion", JSON.stringify(action.payload));
    },
    setDisplayCalories: (state, action: PayloadAction<boolean>) => {
      state.displayCalories = action.payload;
      localStorage.setItem("showCalories", JSON.stringify(action.payload));
    },
    setTwentyFourHours: (state, action: PayloadAction<boolean>) => {
      state.twentyFourHours = action.payload;
      localStorage.setItem("twentyFourHours", JSON.stringify(action.payload));
    },
    setQuoteOrBible: (state, action: PayloadAction<string>) => {
      state.quoteOrBible = action.payload;
      localStorage.setItem("showQuoteOrBible", action.payload);
    },
    setGamification: (state, action: PayloadAction<boolean>) => {
      state.gamification = action.payload;
      localStorage.setItem("gamification", JSON.stringify(action.payload));
    },
    setAutoPushToTomorrow: (state, action: PayloadAction<boolean>) => {
      state.autoPushToTomorrow = action.payload;
      localStorage.setItem("autoPushToTomorrow", JSON.stringify(action.payload));
    },
    setPlannerCover: (state, action: PayloadAction<boolean>) => {
      state.plannerCover = action.payload;
      localStorage.setItem("plannerCover", JSON.stringify(action.payload));
    },
    setPlannerToggles: (state, action: PayloadAction<PlannerToggles>) => {
      state.plannerToggles = action.payload;
      localStorage.setItem("plannerToggles", JSON.stringify(action.payload));
    },
    updatePlannerToggle: (
      state,
      action: PayloadAction<{ key: keyof PlannerToggles; value: boolean }>
    ) => {
      const { key, value } = action.payload;
      state.plannerToggles[key].value = value;
      localStorage.setItem("plannerToggles", JSON.stringify(state.plannerToggles));
    },
    setCoverColor: (state, action: PayloadAction<string>) => {
      state.coverColor = action.payload;
      localStorage.setItem("coverColor", action.payload);
    },
    setSpringIndex: (state, action: PayloadAction<number>) => {
      state.springIndex = action.payload;
      localStorage.setItem("spring", action.payload.toString());
    },
  },
});

export const {
  setDisplayTime,
  setDisplayWeather,
  setDisplayQuestion,
  setDisplayCalories,
  setTwentyFourHours,
  setQuoteOrBible,
  setGamification,
  setAutoPushToTomorrow,
  setPlannerCover,
  setPlannerToggles,
  updatePlannerToggle,
  setCoverColor,
  setSpringIndex,
} = settingsSlice.actions;

export default settingsSlice.reducer;
