import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../slices/authSlice";
import formReducer from "../slices/formSlice";
import relaxSoundsReducer from "../slices/relaxSoundsSlice";
import dailyQuestionReducer from "../slices/dailyQuestionSlice";
import plannerReducer from "../slices/plannerSlice";
import uiReducer from "../slices/uiSlice";
import gamificationReducer from "../slices/gamificationSlice";
import settingsReducer from "../slices/settingsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    form: formReducer,
    relaxSounds: relaxSoundsReducer,
    dailyQuestion: dailyQuestionReducer,
    planner: plannerReducer,
    ui: uiReducer,
    gamification: gamificationReducer,
    settings: settingsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE", "persist/REGISTER"],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;