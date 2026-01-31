import Api from "./api";
import type { PlannerData, PlannerResponse } from "./types";
import {
  isOnline,
  savePendingChanges,
  getPendingChanges,
  clearPendingChanges,
  getFieldTimestamps,
  saveFieldTimestamp,
  clearFieldTimestamps,
  prepareSyncPayload,
  updateLastSyncTimestamp,
  hasPendingChanges,
  normalizeDate,
} from "@/utils/offlineSync";
import { getPersistedUserId } from "../utils/persistedAuth";

const formatDateForBackend = (date: string): string => {
  if (!date) {
    return new Date().toISOString().split("T")[0] + "T00:00:00.000Z";
  }
  if (date.includes("T")) return date;
  return `${date}T00:00:00.000Z`;
};

const transformToBackendFormat = (
  planData: Partial<PlannerData> & Record<string, unknown>
): Record<string, unknown> => {
  const transformed: Record<string, unknown> = { ...planData };

  const breakfast = planData.breakfast as unknown;
  const lunch = planData.lunch as unknown;
  const dinner = planData.dinner as unknown;

  if (breakfast !== undefined || lunch !== undefined || dinner !== undefined) {
    transformed.meals = {
      breakfast: breakfast || [{ meal: "", calories: "" }],
      lunch: lunch || [{ meal: "", calories: "" }],
      dinner: dinner || [{ meal: "", calories: "" }],
    };
    delete transformed.breakfast;
    delete transformed.lunch;
    delete transformed.dinner;
  }

  if (planData.waterLevel !== undefined) {
    transformed.water = planData.waterLevel;
    delete transformed.waterLevel;
  }

  if (planData.gratefulFor !== undefined && planData.gratefulForMorning === undefined) {
    transformed.gratefulForMorning = planData.gratefulFor;
    delete transformed.gratefulFor;
  }

  return transformed;
};

const generateUniqueId = (prefix: string, index: number): string =>
  `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}_${index}`;

const ensureTodoIds = (
  todos: Array<{ _id?: string; text?: string; checked?: boolean }>,
  prefix: string
): Array<{ _id: string; text: string; checked: boolean }> => {
  const seenIds = new Set<string>();
  return todos.map((todo, index) => {
    let id = todo._id;
    if (!id || seenIds.has(id)) {
      id = generateUniqueId(prefix, index);
    }
    seenIds.add(id);
    return {
      _id: id,
      text: todo.text || "",
      checked: todo.checked || false,
    };
  });
};

const transformFromBackendFormat = (data: Record<string, unknown>): PlannerData => {
  const transformed: Record<string, unknown> = { ...data };

  if (data.meals && typeof data.meals === "object") {
    const meals = data.meals as { breakfast?: unknown; lunch?: unknown; dinner?: unknown };
    transformed.breakfast = meals.breakfast || [{ meal: "", calories: "" }];
    transformed.lunch = meals.lunch || [{ meal: "", calories: "" }];
    transformed.dinner = meals.dinner || [{ meal: "", calories: "" }];
    delete transformed.meals;
  }

  if (data.water !== undefined) {
    transformed.waterLevel = data.water;
    delete transformed.water;
  }

  if (data.gratefulForMorning !== undefined && data.gratefulFor === undefined) {
    transformed.gratefulFor = data.gratefulForMorning;
  }

  if (Array.isArray(transformed.mainThreeTodo)) {
    transformed.mainThreeTodo = ensureTodoIds(
      transformed.mainThreeTodo as Array<{ _id?: string; text?: string; checked?: boolean }>,
      "main"
    );
  }
  if (Array.isArray(transformed.dailyToDo)) {
    transformed.dailyToDo = ensureTodoIds(
      transformed.dailyToDo as Array<{ _id?: string; text?: string; checked?: boolean }>,
      "daily"
    );
  }

  return transformed as PlannerData;
};

const PlannerApi = {
  fetchByDate: async (date: string): Promise<PlannerResponse> => {
    const userId = getPersistedUserId();
    const localData = PlannerApi.getLocalData(date);
    if (!userId) {
      if (localData) {
        console.error("Fetch failed, using local data: User not authenticated");
        return { planner: localData, message: "Loaded from local storage" };
      }
      throw { message: "User not authenticated" };
    }

    if (!isOnline()) {
      console.log("[PlannerApi] Offline - returning local data");
      if (localData) {
        return { planner: localData, message: "Loaded from local storage (offline)" };
      }
      return {
        planner: PlannerApi.getDefaultPlanData(date),
        message: "Using default data (offline)",
      };
    }

    try {
      const formattedDate = formatDateForBackend(date);
      const localTime = new Date().toISOString();
      const url = `/plans/${userId}/${formattedDate}`;
      const method = "GET";

      const response = await Api.request<Record<string, unknown> | null>({
        url,
        method,
        params: { localTime },
      });

      let serverData: PlannerData;
      if (!response) {
        serverData = PlannerApi.getDefaultPlanData(date);
      } else {
        serverData = transformFromBackendFormat(response);
        serverData.date = formattedDate;
      }

      if (hasPendingChanges(date) && localData) {
        console.log("[PlannerApi] Found pending offline changes, merging...");
        const fieldTimestamps = getFieldTimestamps(date);
        const mergedData = prepareSyncPayload(serverData, localData, fieldTimestamps);
        try {
          const syncResponse = await PlannerApi.syncToServer(date, mergedData);
          clearPendingChanges(date);
          updateLastSyncTimestamp();
          console.log("Offline changes synced successfully");
          return syncResponse;
        } catch (syncError) {
          console.error("Failed to sync offline changes:", syncError);
          PlannerApi.saveLocalData(date, mergedData);
          return { planner: mergedData, message: "Merged data, sync pending" };
        }
      }

      PlannerApi.saveLocalData(date, serverData);
      updateLastSyncTimestamp();
      return { planner: serverData };
    } catch (error) {
      console.error("Fetch failed, using local data:", error);
      if (localData) {
        return { planner: localData, message: "Loaded from local storage (error fallback)" };
      }
      throw error;
    }
  },

  fetchToday: async (): Promise<PlannerResponse> => {
    const today = new Date().toISOString().split("T")[0];
    return PlannerApi.fetchByDate(today as string);
  },

  save: async (date: string, planData: Partial<PlannerData>): Promise<PlannerResponse> => {
    const userId = getPersistedUserId();
    const formattedDate = formatDateForBackend(date);

    const existingLocal = PlannerApi.getLocalData(date);
    const mergedLocalData = { ...existingLocal, ...planData, date: formattedDate } as PlannerData;

    PlannerApi.saveLocalData(date, mergedLocalData);

    Object.keys(planData).forEach((field) => {
      saveFieldTimestamp(date, field);
    });

    if (!userId) {
      savePendingChanges(date, planData, getFieldTimestamps(date));
      throw { message: "User not authenticated - saved locally only", status: 401 };
    }

    if (!isOnline()) {
      console.log("Offline - saving locally and queuing for sync");
      savePendingChanges(date, planData, getFieldTimestamps(date));
      return { planner: mergedLocalData, message: "Saved locally (offline)" };
    }

    try {
      const response = await PlannerApi.syncToServer(date, mergedLocalData);
      clearPendingChanges(date);
      updateLastSyncTimestamp();
      return response;
    } catch (error) {
      console.error(" Save failed, queuing for later sync:", error);
      savePendingChanges(date, planData, getFieldTimestamps(date));
      throw error;
    }
  },

  syncToServer: async (date: string, planData: PlannerData): Promise<PlannerResponse> => {
    const userId = getPersistedUserId();
    if (!userId) {
      throw { message: "User not authenticated", status: 401 };
    }

    const formattedDate = formatDateForBackend(date);
    const url = `/plans/${userId}/${formattedDate}`;
    const method = "PUT";

    const transformedData = transformToBackendFormat(planData);

    const fieldTimestamps = getFieldTimestamps(date);

    const response = await Api.request<PlannerData>({
      url,
      method,
      data: { ...transformedData, date: formattedDate, user: userId, fieldTimestamps },
    });

    const transformedResponse = transformFromBackendFormat(response as Record<string, unknown>);
    PlannerApi.saveLocalData(date, transformedResponse);

    clearFieldTimestamps(date);

    return { planner: transformedResponse };
  },

  syncPendingChanges: async (): Promise<{ success: string[]; failed: string[] }> => {
    const pending = getPendingChanges();
    const results = { success: [] as string[], failed: [] as string[] };

    if (!isOnline() || pending.length === 0) {
      return results;
    }

    console.log(`[PlannerApi] Syncing ${pending.length} pending changes...`);

    for (const change of pending) {
      try {
        const localData = PlannerApi.getLocalData(change.date);
        if (localData) {
          const userId = getPersistedUserId();
          if (!userId) continue;

          const formattedDate = formatDateForBackend(change.date);
          const url = `/plans/${userId}/${formattedDate}`;

          let serverData: PlannerData | null = null;
          try {
            const serverResponse = await Api.request<Record<string, unknown> | null>({
              url,
              method: "GET",
              params: { localTime: new Date().toISOString() },
            });
            if (serverResponse) {
              serverData = transformFromBackendFormat(serverResponse);
            }
          } catch {
            serverData = null;
          }

          const mergedData = prepareSyncPayload(serverData, localData, change.fieldTimestamps);

          await PlannerApi.syncToServer(change.date, mergedData);
          clearPendingChanges(change.date);
          results.success.push(change.date);
          console.log(`[PlannerApi] Synced changes for ${change.date}`);
        }
      } catch (error) {
        console.error(`[PlannerApi] Failed to sync ${change.date}:`, error);
        results.failed.push(change.date);
      }
    }

    if (results.success.length > 0) {
      updateLastSyncTimestamp();
    }

    return results;
  },

  create: async (date: string, planData: Partial<PlannerData>): Promise<PlannerResponse> => {
    const userId = getPersistedUserId();

    if (!userId) {
      return PlannerApi.save(date, planData);
    }

    const formattedDate = formatDateForBackend(date);
    const url = `/plans/${userId}/${formattedDate}`;
    const method = "POST";

    const transformedData = transformToBackendFormat(planData);

    const response = await Api.request<PlannerData>({
      url,
      method,
      data: { ...transformedData, date: formattedDate, user: userId },
    });

    return { planner: response };
  },

  updateField: async (date: string, field: string, value: unknown): Promise<PlannerResponse> => {
    const existingLocal = PlannerApi.getLocalData(date) || PlannerApi.getDefaultPlanData(date);
    const updatedData = { ...existingLocal, [field]: value };

    saveFieldTimestamp(date, field);

    return PlannerApi.save(date, updatedData);
  },

  getLocalData: (date: string): PlannerData | null => {
    const normalizedDateStr = normalizeDate(date);
    const storageKey = `planner_${normalizedDateStr}`;
    const data = localStorage.getItem(storageKey);
    return data ? JSON.parse(data) : null;
  },

  saveLocalData: (date: string, planData: PlannerData): void => {
    const normalizedDateStr = normalizeDate(date);
    const storageKey = `planner_${normalizedDateStr}`;
    localStorage.setItem(storageKey, JSON.stringify(planData));
  },

  getDefaultPlanData: (date: string): PlannerData => {
    return {
      date: formatDateForBackend(date),
      mainThreeTodo: [
        { _id: generateUniqueId("main", 0), text: "", checked: false },
        { _id: generateUniqueId("main", 1), text: "", checked: false },
        { _id: generateUniqueId("main", 2), text: "", checked: false },
      ],
      dailyToDo: [
        { _id: generateUniqueId("daily", 0), text: "", checked: false },
        { _id: generateUniqueId("daily", 1), text: "", checked: false },
        { _id: generateUniqueId("daily", 2), text: "", checked: false },
      ],
      breakfast: [{ meal: "", calories: "" }],
      lunch: [{ meal: "", calories: "" }],
      dinner: [{ meal: "", calories: "" }],
      sleep: {
        hours: "",
        mood: "",
        sleepStart: "",
        sleepEnd: "",
      },
      excitedAbout: "",
      gratefulFor: "",
      waterLevel: 0,
      meditation: false,
      relaxation: false,
      exercise: false,
      happyScale: 0,
      happyMoment: "",
      gratefulForTonight: "",
      dailyQuestion: { question: "", answer: "" },
    } as unknown as PlannerData;
  },

  hasPendingChanges: (date?: string): boolean => {
    if (date) {
      return hasPendingChanges(date);
    }
    return getPendingChanges().length > 0;
  },

  getPendingChangesCount: (): number => {
    return getPendingChanges().length;
  },
};

export default PlannerApi;
