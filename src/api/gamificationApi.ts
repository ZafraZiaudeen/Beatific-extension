import type { ApiError } from "./types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

export interface GamificationData {
    points: number;
    level: number;
    streak: number;
    lastActivityDate: string | null;
    dailyProgress: {
        plannerFieldsFilled: number;
        dailyQuestionAnswered: boolean;
    };
}

export interface GamificationResponse {
    gamification: GamificationData;
    message?: string;
}

export interface UpdatePointsRequest {
    points: number;
    source: "planner" | "dailyQuestion";
    date: string;
}

const STORAGE_KEY = "gamification-data";

export const getLocalGamificationData = (date: string): GamificationData | null => {
    try {
        const stored = localStorage.getItem(`${STORAGE_KEY}-${date}`);
        return stored ? JSON.parse(stored) : null;
    } catch {
        return null;
    }
};

export const saveLocalGamificationData = (date: string, data: GamificationData): void => {
    try {
        localStorage.setItem(`${STORAGE_KEY}-${date}`, JSON.stringify(data));
        // Also store the legacy format for backward compatibility
        localStorage.setItem(`gamification-points-${date}`, String(data.points));
    } catch (error) {
        console.warn("Failed to save gamification data to localStorage:", error);
    }
};

export const fetchGamificationApi = async (date: string): Promise<GamificationResponse> => {
    try {
        const token = localStorage.getItem("authToken");

        const response = await fetch(`${API_BASE_URL}/gamification?date=${date}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                ...(token && { Authorization: `Bearer ${token}` }),
            },
        });

        if (!response.ok) {
            const error = await response.json();
            throw {
                message: error.message || "Failed to fetch gamification data",
                status: response.status,
            } as ApiError;
        }

        const data = await response.json();
        saveLocalGamificationData(date, data.gamification);
        return data;
    } catch (error) {
        if ((error as ApiError).message) {
            throw error;
        }
        throw {
            message: "Network error. Please check your connection.",
            status: 0,
        } as ApiError;
    }
};

export const updateGamificationPointsApi = async (
    request: UpdatePointsRequest
): Promise<GamificationResponse> => {
    try {
        const token = localStorage.getItem("authToken");

        const response = await fetch(`${API_BASE_URL}/gamification/points`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                ...(token && { Authorization: `Bearer ${token}` }),
            },
            body: JSON.stringify(request),
        });

        if (!response.ok) {
            const error = await response.json();
            throw {
                message: error.message || "Failed to update gamification points",
                status: response.status,
            } as ApiError;
        }

        const data = await response.json();
        saveLocalGamificationData(request.date, data.gamification);
        return data;
    } catch (error) {
        if ((error as ApiError).message) {
            throw error;
        }
        throw {
            message: "Network error. Please check your connection.",
            status: 0,
        } as ApiError;
    }
};

export const syncGamificationApi = async (
    date: string,
    data: Partial<GamificationData>
): Promise<GamificationResponse> => {
    try {
        const token = localStorage.getItem("authToken");

        const response = await fetch(`${API_BASE_URL}/gamification/sync`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                ...(token && { Authorization: `Bearer ${token}` }),
            },
            body: JSON.stringify({ date, ...data }),
        });

        if (!response.ok) {
            const error = await response.json();
            throw {
                message: error.message || "Failed to sync gamification data",
                status: response.status,
            } as ApiError;
        }

        const responseData = await response.json();
        saveLocalGamificationData(date, responseData.gamification);
        return responseData;
    } catch (error) {
        if ((error as ApiError).message) {
            throw error;
        }
        throw {
            message: "Network error. Please check your connection.",
            status: 0,
        } as ApiError;
    }
};
