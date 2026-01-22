import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import authReducer from "../slices/authSlice";
import formReducer from "../slices/formSlice";
import relaxSoundsReducer from "../slices/relaxSoundsSlice";
import dailyQuestionReducer from "../slices/dailyQuestionSlice";
import plannerReducer from "../slices/plannerSlice";
import uiReducer from "../slices/uiSlice";
import gamificationReducer from "../slices/gamificationSlice";
import settingsReducer from "../slices/settingsSlice";
import { authListenerMiddleware } from "../middleware/authMiddleware";

import contentReducer from "../slices/contentSlice";

const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["user", "token", "isAuthenticated"],
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  form: formReducer,
  relaxSounds: relaxSoundsReducer,
  dailyQuestion: dailyQuestionReducer,
  planner: plannerReducer,
  ui: uiReducer,
  gamification: gamificationReducer,
  settings: settingsReducer,
  content: contentReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        warnAfter: 100,
      },
      immutableCheck: {
        warnAfter: 100,
      },
    }).prepend(authListenerMiddleware.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
