import Api from "./api";
import type { PlannerData, PlannerResponse } from "./types";

const getUserId = (): string | null => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
        try {
            const user = JSON.parse(userStr);
            return user.id || user._id;
        } catch {
            return null;
        }
    }
    return null;
};

const formatDateForBackend = (date: string): string => {
    if (date.includes("T")) return date;
    return `${date}T00:00:00.000Z`;
};

const PlannerApi = {
    fetchByDate: async (date: string): Promise<PlannerResponse> => {
        const userId = getUserId();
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

        const response = await Api.request<PlannerData | null>({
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

        return { planner: response };
    },

    fetchToday: async (): Promise<PlannerResponse> => {
        const today = new Date().toISOString().split("T")[0];
        return PlannerApi.fetchByDate(today as string);
    },

    save: async (date: string, planData: Partial<PlannerData>): Promise<PlannerResponse> => {
        const userId = getUserId();

        if (!userId) {
            const storageKey = `planner_${date}`;
            const existingData = localStorage.getItem(storageKey);
            const existing = existingData ? JSON.parse(existingData) : {};
            const merged = { ...existing, ...planData, date };
            localStorage.setItem(storageKey, JSON.stringify(merged));
            return { planner: merged as PlannerData, message: "Saved locally" };
        }

        const formattedDate = formatDateForBackend(date);
        const url = `/plans/${userId}/${formattedDate}`;
        const method = "PUT";

        const response = await Api.request<PlannerData>({
            url,
            method,
            data: { ...planData, date: formattedDate, user: userId },
        });

        return { planner: response };
    },

    create: async (date: string, planData: Partial<PlannerData>): Promise<PlannerResponse> => {
        const userId = getUserId();

        if (!userId) {
            return PlannerApi.save(date, planData);
        }

        const formattedDate = formatDateForBackend(date);
        const url = `/plans/${userId}/${formattedDate}`;
        const method = "POST";

        const response = await Api.request<PlannerData>({
            url,
            method,
            data: { ...planData, date: formattedDate, user: userId },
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
        meals: {
            breakfast: [{ meal: "", calories: "" }],
            lunch: [{ meal: "", calories: "" }],
            dinner: [{ meal: "", calories: "" }],
        },
        sleep: {
            hours: "",
            mood: "",
            sleepStart: "",
            sleepEnd: "",
        },
        excitedAbout: "",
        gratefulForMorning: "",
        water: 0,
        meditation: false,
        relaxation: false,
        exercise: false,
        happyScale: 0,
        happyMoment: "",
        gratefulForTonight: "",
        dailyQuestion: { question: "", answer: "" },
    }),
};

export default PlannerApi;
