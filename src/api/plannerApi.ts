import type { PlannerData, PlannerResponse, ApiError } from "./types";

export const fetchPlannerByDateApi = async (date: string): Promise<PlannerResponse> => {
    const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;

    const headers: HeadersInit = {
        "Content-Type": "application/json",
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`/api/planner/${date}`, {
        method: "GET",
        headers,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw {
            message: error.message || "Failed to fetch planner data",
            status: response.status
        } as ApiError;
    }

    return response.json();
};

export const fetchTodayPlannerApi = async (): Promise<PlannerResponse> => {
    const today = new Date().toISOString().split("T")[0];
    return fetchPlannerByDateApi(today as string);
};


export const savePlannerApi = async (
    date: string,
    planData: Partial<PlannerData>
): Promise<PlannerResponse> => {
    const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;

    if (!token) {
        const storageKey = `planner_${date}`;
        const existingData = localStorage.getItem(storageKey);
        const existing = existingData ? JSON.parse(existingData) : {};
        const merged = { ...existing, ...planData, date };
        localStorage.setItem(storageKey, JSON.stringify(merged));
        return { planner: merged as PlannerData, message: "Saved locally" };
    }

    const response = await fetch(`/api/planner/${date}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...planData, date }),
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw {
            message: error.message || "Failed to save planner data",
            status: response.status
        } as ApiError;
    }

    return response.json();
};

export const updatePlannerFieldApi = async (
    date: string,
    field: string,
    value: unknown
): Promise<PlannerResponse> => {
    const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;

    if (!token) {
        const storageKey = `planner_${date}`;
        const existingData = localStorage.getItem(storageKey);
        const existing = existingData ? JSON.parse(existingData) : {};
        existing[field] = value;
        localStorage.setItem(storageKey, JSON.stringify(existing));
        return { planner: existing as PlannerData, message: "Updated locally" };
    }

    const response = await fetch(`/api/planner/${date}/field`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ field, value }),
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw {
            message: error.message || "Failed to update planner field",
            status: response.status
        } as ApiError;
    }

    return response.json();
};


export const getLocalPlannerData = (date: string): PlannerData | null => {
    const storageKey = `planner_${date}`;
    const data = localStorage.getItem(storageKey);
    return data ? JSON.parse(data) : null;
};

export const saveLocalPlannerData = (date: string, planData: PlannerData): void => {
    const storageKey = `planner_${date}`;
    localStorage.setItem(storageKey, JSON.stringify(planData));
};
