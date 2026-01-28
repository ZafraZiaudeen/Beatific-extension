import type { PlannerData, PlannerTodo, PlannerMeal } from "@/api/types";

const OFFLINE_SYNC_KEYS = {
  PENDING_CHANGES: "offline_pending_changes",
  LAST_SYNC_TIMESTAMP: "offline_last_sync",
  OFFLINE_MODE: "offline_mode_active",
  FIELD_TIMESTAMPS: "offline_field_timestamps",
} as const;

export const normalizeDate = (date: string): string => {
  if (!date) {
    return new Date().toISOString().split("T")[0] as string;
  }
  if (date.includes("T")) {
    return date.split("T")[0] as string;
  }
  return date;
};

const ARRAY_FIELDS: (keyof PlannerData)[] = [
  "mainThreeTodo",
  "dailyToDo",
  "breakfast",
  "lunch",
  "dinner",
];

const SCALAR_FIELDS: (keyof PlannerData)[] = [
  "excitedAbout",
  "sleep",
  "dreamsJournal",
  "waterLevel",
  "exercise",
  "meditation",
  "relaxation",
  "happyScale",
  "happyMoment",
  "gratefulFor",
  "dailyQuestion",
];

interface FieldTimestamps {
  [field: string]: number;
}

interface PendingChanges {
  date: string;
  data: Partial<PlannerData>;
  fieldTimestamps: FieldTimestamps;
  createdAt: number;
}

export const isOnline = (): boolean => {
  return navigator.onLine;
};

export const hasPendingChanges = (date: string): boolean => {
  const normalizedInputDate = normalizeDate(date);
  const pending = getPendingChanges();
  return pending.some((change) => normalizeDate(change.date) === normalizedInputDate);
};

export const getPendingChanges = (): PendingChanges[] => {
  try {
    const stored = localStorage.getItem(OFFLINE_SYNC_KEYS.PENDING_CHANGES);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const savePendingChanges = (
  date: string,
  data: Partial<PlannerData>,
  fieldTimestamps: FieldTimestamps
): void => {
  if (isOnline() && !isOfflineMode()) {
    return;
  }

  const normalizedInputDate = normalizeDate(date);
  const pending = getPendingChanges();
  const existingIndex = pending.findIndex(
    (change) => normalizeDate(change.date) === normalizedInputDate
  );

  const newChange: PendingChanges = {
    date: normalizedInputDate,
    data,
    fieldTimestamps,
    createdAt: Date.now(),
  };

  if (existingIndex >= 0) {
    const existing = pending[existingIndex];
    pending[existingIndex] = {
      ...existing,
      data: mergeLocalData(existing.data, data),
      fieldTimestamps: { ...existing.fieldTimestamps, ...fieldTimestamps },
      createdAt: Date.now(),
    };
  } else {
    pending.push(newChange);
  }

  localStorage.setItem(OFFLINE_SYNC_KEYS.PENDING_CHANGES, JSON.stringify(pending));
};

export const clearPendingChanges = (date: string): void => {
  const normalizedInputDate = normalizeDate(date);
  const pending = getPendingChanges();
  const filtered = pending.filter((change) => normalizeDate(change.date) !== normalizedInputDate);
  localStorage.setItem(OFFLINE_SYNC_KEYS.PENDING_CHANGES, JSON.stringify(filtered));
};

export const clearAllPendingChanges = (): void => {
  localStorage.removeItem(OFFLINE_SYNC_KEYS.PENDING_CHANGES);
};

export const getFieldTimestamps = (date: string): FieldTimestamps => {
  try {
    const normalizedInputDate = normalizeDate(date);
    const stored = localStorage.getItem(
      `${OFFLINE_SYNC_KEYS.FIELD_TIMESTAMPS}_${normalizedInputDate}`
    );
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

export const saveFieldTimestamp = (date: string, field: string): void => {
  if (isOnline() && !isOfflineMode()) {
    return;
  }

  const normalizedInputDate = normalizeDate(date);
  const timestamps = getFieldTimestamps(normalizedInputDate);
  timestamps[field] = Date.now();
  localStorage.setItem(
    `${OFFLINE_SYNC_KEYS.FIELD_TIMESTAMPS}_${normalizedInputDate}`,
    JSON.stringify(timestamps)
  );
};

const mergeLocalData = (
  existing: Partial<PlannerData>,
  newData: Partial<PlannerData>
): Partial<PlannerData> => {
  const merged: Partial<PlannerData> = { ...existing };

  for (const key of Object.keys(newData) as (keyof PlannerData)[]) {
    if (ARRAY_FIELDS.includes(key)) {
      const existingArray = (existing[key] as unknown[]) || [];
      const newArray = (newData[key] as unknown[]) || [];
      (merged as Record<string, unknown>)[key] = mergeArrayFields(
        existingArray,
        newArray,
        key,
        Date.now()
      );
    } else {
      (merged as Record<string, unknown>)[key] = newData[key];
    }
  }

  return merged;
};

const generateTodoId = (): string => {
  return `todo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const isTodoWithContent = (todo: PlannerTodo): boolean => {
  return !!(todo && typeof todo.text === "string" && todo.text.trim().length > 0);
};

const isMealWithContent = (meal: PlannerMeal): boolean => {
  return !!(
    meal &&
    ((typeof meal.meal === "string" && meal.meal.trim().length > 0) ||
      (typeof meal.calories === "string" && meal.calories.trim().length > 0))
  );
};

const mergeArrayFields = (
  serverArray: unknown[],
  localArray: unknown[],
  fieldName: keyof PlannerData,
  localTimestamp?: number,
  serverTimestamp?: number
): unknown[] => {
  if (fieldName === "mainThreeTodo" || fieldName === "dailyToDo") {
    const isMainThree = fieldName === "mainThreeTodo";
    return mergeTodoArrays(
      serverArray as PlannerTodo[],
      localArray as PlannerTodo[],
      isMainThree,
      localTimestamp,
      serverTimestamp
    );
  }

  if (fieldName === "breakfast" || fieldName === "lunch" || fieldName === "dinner") {
    return mergeMealArrays(serverArray as PlannerMeal[], localArray as PlannerMeal[]);
  }

  return localArray;
};

export const mergeTodoArrays = (
  serverTodos: PlannerTodo[],
  localTodos: PlannerTodo[],
  isMainThree: boolean = false,
  localTimestamp?: number,
  serverTimestamp?: number
): PlannerTodo[] => {
  const serverContentTodos = (serverTodos || []).filter(isTodoWithContent);
  const localContentTodos = (localTodos || []).filter(isTodoWithContent);

  if (isMainThree && serverContentTodos.length === 3 && localContentTodos.length === 3) {
    const serverTime = serverTimestamp || 0;
    const localTime = localTimestamp || 0;

    if (localTime > serverTime) {
      const result = localContentTodos.map((todo) => ({
        ...todo,
        _id: todo._id || generateTodoId(),
      }));
      return result;
    } else {
      const result = serverContentTodos.map((todo) => ({
        ...todo,
        _id: todo._id || generateTodoId(),
      }));
      return result;
    }
  }

  const newLocalTodos = localContentTodos.filter(
    (localTodo) =>
      !serverContentTodos.some(
        (serverTodo) => serverTodo.text.trim().toLowerCase() === localTodo.text.trim().toLowerCase()
      )
  );

  let mergedContentTodos = [...serverContentTodos, ...newLocalTodos];

  if (isMainThree && mergedContentTodos.length > 3) {
    const todosWithTimestamps = mergedContentTodos.map((todo) => {
      const isLocalTodo = localContentTodos.some(
        (lt) => lt.text.trim().toLowerCase() === todo.text.trim().toLowerCase()
      );

      return {
        ...todo,
        _timestamp: isLocalTodo && localTimestamp ? localTimestamp : serverTimestamp || 0,
      };
    });

    todosWithTimestamps.sort((a, b) => (b._timestamp || 0) - (a._timestamp || 0));
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    mergedContentTodos = [todosWithTimestamps[0]].map(({ _timestamp: _, ...todo }) => todo);
  }

  const result = mergedContentTodos.map((todo) => ({
    ...todo,
    _id: todo._id || generateTodoId(),
  }));

  if (isMainThree) {
    while (result.length < 3) {
      result.push({
        _id: generateTodoId(),
        text: "",
        checked: false,
      });
    }
  }
  return result;
};

export const mergeMealArrays = (
  serverMeals: PlannerMeal[],
  localMeals: PlannerMeal[]
): PlannerMeal[] => {
  const serverContentMeals = (serverMeals || []).filter(isMealWithContent);

  const localContentMeals = (localMeals || []).filter(isMealWithContent);

  const newLocalMeals = localContentMeals.filter(
    (localMeal) =>
      !serverContentMeals.some(
        (serverMeal) =>
          serverMeal.meal.trim().toLowerCase() === localMeal.meal.trim().toLowerCase() &&
          serverMeal.calories === localMeal.calories
      )
  );

  const mergedMeals = [...serverContentMeals, ...newLocalMeals];

  if (mergedMeals.length === 0) {
    mergedMeals.push({ meal: "", calories: "" });
  }

  return mergedMeals;
};

export const mergeScalarField = <T>(
  serverValue: T,
  localValue: T,
  serverTimestamp: number,
  localTimestamp: number
): T => {
  if (localTimestamp > serverTimestamp) {
    return localValue;
  }
  return serverValue;
};

const isEmptyValue = (value: unknown): boolean => {
  if (value === null || value === undefined) return true;
  if (typeof value === "string" && value.trim() === "") return true;
  if (typeof value === "number" && value === 0) return true;
  if (typeof value === "boolean" && value === false) return true;
  if (typeof value === "object") {
    return Object.values(value).every(isEmptyValue);
  }
  return false;
};

export const mergeServerAndLocalData = (
  serverData: PlannerData,
  localData: Partial<PlannerData>,
  serverTimestamp: number,
  localFieldTimestamps: FieldTimestamps
): PlannerData => {
  const merged: PlannerData = { ...serverData };

  for (const field of ARRAY_FIELDS) {
    const serverArray = serverData[field] as unknown[];
    const localArray = localData[field] as unknown[] | undefined;

    if (localArray && localArray.length > 0) {
      const fieldTimestamp = localFieldTimestamps[field] || 0;

      (merged as Record<string, unknown>)[field] = mergeArrayFields(
        serverArray || [],
        localArray,
        field,
        fieldTimestamp,
        serverTimestamp
      );
    }
  }

  for (const field of SCALAR_FIELDS) {
    const localTimestamp = localFieldTimestamps[field] || 0;
    const localValue = localData[field];

    if (localValue !== undefined && localTimestamp > 0) {
      if (localTimestamp > serverTimestamp) {
        (merged as Record<string, unknown>)[field] = localValue;
      } else if (isEmptyValue(serverData[field]) && !isEmptyValue(localValue)) {
        (merged as Record<string, unknown>)[field] = localValue;
      }
    }
  }

  return merged;
};

export const prepareSyncPayload = (
  serverData: PlannerData | null,
  localData: PlannerData,
  localFieldTimestamps: FieldTimestamps
): PlannerData => {
  if (!serverData) {
    return localData;
  }

  const serverTimestamp = serverData.updatedAt
    ? new Date(serverData.updatedAt as string).getTime()
    : Date.now() - 1000;

  return mergeServerAndLocalData(serverData, localData, serverTimestamp, localFieldTimestamps);
};

export const initializeOfflineSync = (
  onOnline: () => void,
  onOffline: () => void
): (() => void) => {
  const handleOnline = () => {
    console.log("[OfflineSync] Device is back online");
    localStorage.setItem(OFFLINE_SYNC_KEYS.OFFLINE_MODE, "false");
    onOnline();
  };

  const handleOffline = () => {
    console.log("[OfflineSync] Device went offline");
    localStorage.setItem(OFFLINE_SYNC_KEYS.OFFLINE_MODE, "true");
    onOffline();
  };

  window.addEventListener("online", handleOnline);
  window.addEventListener("offline", handleOffline);

  if (!isOnline()) {
    localStorage.setItem(OFFLINE_SYNC_KEYS.OFFLINE_MODE, "true");
  } else {
    localStorage.setItem(OFFLINE_SYNC_KEYS.OFFLINE_MODE, "false");
  }

  return () => {
    window.removeEventListener("online", handleOnline);
    window.removeEventListener("offline", handleOffline);
  };
};

export const getLastSyncTimestamp = (): number | null => {
  const stored = localStorage.getItem(OFFLINE_SYNC_KEYS.LAST_SYNC_TIMESTAMP);
  return stored ? parseInt(stored, 10) : null;
};

export const updateLastSyncTimestamp = (): void => {
  localStorage.setItem(OFFLINE_SYNC_KEYS.LAST_SYNC_TIMESTAMP, Date.now().toString());
};

export const isOfflineMode = (): boolean => {
  return localStorage.getItem(OFFLINE_SYNC_KEYS.OFFLINE_MODE) === "true";
};

export const debugSyncState = (date: string): void => {
  const normalizedInputDate = normalizeDate(date);
  console.log("[OfflineSync] Debug State:", {
    isOnline: isOnline(),
    isOfflineMode: isOfflineMode(),
    hasPendingChanges: hasPendingChanges(normalizedInputDate),
    pendingChanges: getPendingChanges(),
    fieldTimestamps: getFieldTimestamps(normalizedInputDate),
    lastSyncTimestamp: getLastSyncTimestamp(),
  });
};

export default {
  isOnline,
  hasPendingChanges,
  getPendingChanges,
  savePendingChanges,
  clearPendingChanges,
  clearAllPendingChanges,
  getFieldTimestamps,
  saveFieldTimestamp,
  mergeTodoArrays,
  mergeMealArrays,
  mergeScalarField,
  mergeServerAndLocalData,
  prepareSyncPayload,
  initializeOfflineSync,
  getLastSyncTimestamp,
  updateLastSyncTimestamp,
  isOfflineMode,
  debugSyncState,
  normalizeDate,
};
