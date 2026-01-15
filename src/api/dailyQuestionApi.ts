import type { DailyQuestionResponse, ApiError } from "./types";

export const fetchDailyQuestionApi = async (): Promise<DailyQuestionResponse> => {
    const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;

    const headers: HeadersInit = {
        "Content-Type": "application/json",
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch("/api/daily-question", {
        method: "GET",
        headers,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw {
            message: error.message || "Failed to fetch daily question",
            status: response.status
        } as ApiError;
    }

    return response.json();
};

export const saveDailyAnswerApi = async (answer: string, questionId?: string): Promise<void> => {
    const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;

    if (!token) {
        return;
    }

    const response = await fetch("/api/daily-question/answer", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ answer, questionId }),
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw {
            message: error.message || "Failed to save answer",
            status: response.status
        } as ApiError;
    }
};
