import Api from "./api";
import type { PlannerData, PlannerResponse } from "./types";
import { getPersistedUserId } from "@/utils/persistedAuth";

// Format date for backend - always use full ISO format
const formatDateForBackend = (date: string): string => {
    if (!date) {
        // If no date provided, use today's date
        return new Date().toISOString().split("T")[0] + "T00:00:00.000Z";
    }
    if (date.includes("T")) return date;
    return `${date}T00:00:00.000Z`;
};

// Transform frontend planData to backend format
// Frontend uses: breakfast, lunch, dinner (top-level), waterLevel
// Backend expects: meals { breakfast, lunch, dinner }, water
const transformToBackendFormat = (planData: Partial<PlannerData> & Record<string, unknown>): Record<string, unknown> => {
    const transformed: Record<string, unknown> = { ...planData };

    // Transform separate meal fields into meals object if they exist at top level
    const breakfast = planData.breakfast as unknown;
    const lunch = planData.lunch as unknown;
    const dinner = planData.dinner as unknown;

    if (breakfast !== undefined || lunch !== undefined || dinner !== undefined) {
        // Build meals object from top-level meal fields
        transformed.meals = {
            breakfast: breakfast || [{ meal: "", calories: "" }],
            lunch: lunch || [{ meal: "", calories: "" }],
            dinner: dinner || [{ meal: "", calories: "" }],
        };
        // Remove top-level meal fields (backend doesn't expect these)
        delete transformed.breakfast;
        delete transformed.lunch;
        delete transformed.dinner;
    }

    // Transform waterLevel to water
    if (planData.waterLevel !== undefined) {
        transformed.water = planData.waterLevel;
        delete transformed.waterLevel;
    }

    // Transform gratefulFor to gratefulForMorning if gratefulForMorning is not set
    if (planData.gratefulFor !== undefined && planData.gratefulForMorning === undefined) {
        transformed.gratefulForMorning = planData.gratefulFor;
        delete transformed.gratefulFor;
    }

    return transformed;
};

// Transform backend response to frontend format
// Backend returns: meals { breakfast, lunch, dinner }, water
// Frontend expects: breakfast, lunch, dinner (top-level), waterLevel
const transformFromBackendFormat = (data: Record<string, unknown>): PlannerData => {
    const transformed: Record<string, unknown> = { ...data };

    // Transform meals object to top-level meal fields
    if (data.meals && typeof data.meals === 'object') {
        const meals = data.meals as { breakfast?: unknown; lunch?: unknown; dinner?: unknown };
        transformed.breakfast = meals.breakfast || [{ meal: "", calories: "" }];
        transformed.lunch = meals.lunch || [{ meal: "", calories: "" }];
        transformed.dinner = meals.dinner || [{ meal: "", calories: "" }];
        delete transformed.meals;
    }

    // Transform water to waterLevel
    if (data.water !== undefined) {
        transformed.waterLevel = data.water;
        delete transformed.water;
    }

    // Transform gratefulForMorning to gratefulFor if gratefulFor is not set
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

        // Transform backend format to frontend format
        const transformedPlanner = transformFromBackendFormat(response);
        return { planner: transformedPlanner };
    },

    fetchToday: async (): Promise<PlannerResponse> => {
        const today = new Date().toISOString().split("T")[0];
        return PlannerApi.fetchByDate(today as string);
    },

    save: async (date: string, planData: Partial<PlannerData>): Promise<PlannerResponse> => {
        const userId = getPersistedUserId();

        if (!userId) {
            // User not authenticated - save locally only and throw error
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

        // Transform frontend data format to backend format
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

        // Transform frontend data format to backend format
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

    getDefaultPlanData: (date: string): PlannerData => ({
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
        // Frontend format: top-level meal fields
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
        // Frontend uses waterLevel instead of water
        waterLevel: 0,
        meditation: false,
        relaxation: false,
        exercise: false,
        happyScale: 0,
        happyMoment: "",
        gratefulForTonight: "",
        dailyQuestion: { question: "", answer: "" },
    } as unknown as PlannerData),
};

export default PlannerApi;
