import Api from "./api";
import type { PlannerData, PlannerResponse } from "./types";
import { getPersistedUserId } from "@/utils/persistedAuth";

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

  return transformed as PlannerData;
};

const PlannerApi = {
  fetchByDate: async (date: string): Promise<PlannerResponse> => {
    const userId = getPersistedUserId();
    if (!userId) {
      const localData = PlannerApi.getLocalData(date);
      if (localData) {
        return { planner: localData, message: "Loaded from local storage" };
      }
      throw { message: "User not authenticated" };
    }

    const formattedDate = formatDateForBackend(date);
    const localTime = new Date().toISOString();
    const url = `/plans/${userId}/${formattedDate}`;
    const method = "GET";

    const response = await Api.request<Record<string, unknown> | null>({
      url,
      method,
      params: { localTime },
    });

    if (!response) {
      return {
        planner: PlannerApi.getDefaultPlanData(date),
        message: "No plan found, using defaults",
      };
    }

    const transformedPlanner = transformFromBackendFormat(response);

    transformedPlanner.date = formattedDate;

    return { planner: transformedPlanner };
  },

  fetchToday: async (): Promise<PlannerResponse> => {
    const today = new Date().toISOString().split("T")[0];
    return PlannerApi.fetchByDate(today as string);
  },

  save: async (date: string, planData: Partial<PlannerData>): Promise<PlannerResponse> => {
    const userId = getPersistedUserId();

    if (!userId) {
      const storageKey = `planner_${date}`;
      const existingData = localStorage.getItem(storageKey);
      const existing = existingData ? JSON.parse(existingData) : {};
      const merged = { ...existing, ...planData, date };
      localStorage.setItem(storageKey, JSON.stringify(merged));
      throw { message: "User not authenticated - saved locally only", status: 401 };
    }

    const formattedDate = formatDateForBackend(date);
    const url = `/plans/${userId}/${formattedDate}`;
    const method = "PUT";

    const transformedData = transformToBackendFormat(planData);

    const response = await Api.request<PlannerData>({
      url,
      method,
      data: { ...transformedData, date: formattedDate, user: userId },
    });

    return { planner: response };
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
    return PlannerApi.save(date, updatedData);
  },

  getLocalData: (date: string): PlannerData | null => {
    const storageKey = `planner_${date}`;
    const data = localStorage.getItem(storageKey);
    return data ? JSON.parse(data) : null;
  },

  saveLocalData: (date: string, planData: PlannerData): void => {
    const storageKey = `planner_${date}`;
    localStorage.setItem(storageKey, JSON.stringify(planData));
  },

  getDefaultPlanData: (date: string): PlannerData =>
    ({
      date: formatDateForBackend(date),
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
    }) as unknown as PlannerData,
};

export default PlannerApi;
