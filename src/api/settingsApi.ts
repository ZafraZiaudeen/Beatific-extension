import type {
    UpdateProfileCredentials,
    UpdatePasswordCredentials,
    UpdateProfileResponse,
    UpdatePasswordResponse,
    ApiError,
} from "./types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

export const updateProfileApi = async (
    credentials: UpdateProfileCredentials
): Promise<UpdateProfileResponse> => {
    try {
        const token = localStorage.getItem("authToken");

        const response = await fetch(`${API_BASE_URL}/user/profile`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                ...(token && { Authorization: `Bearer ${token}` }),
            },
            body: JSON.stringify(credentials),
        });

        if (!response.ok) {
            const error = await response.json();
            throw {
                message: error.message || "Failed to update profile",
                status: response.status,
            } as ApiError;
        }

        return await response.json();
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

export const updatePasswordApi = async (
    credentials: UpdatePasswordCredentials
): Promise<UpdatePasswordResponse> => {
    try {
        const token = localStorage.getItem("authToken");

        const response = await fetch(`${API_BASE_URL}/user/password`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                ...(token && { Authorization: `Bearer ${token}` }),
            },
            body: JSON.stringify(credentials),
        });

        if (!response.ok) {
            const error = await response.json();
            throw {
                message: error.message || "Failed to update password",
                status: response.status,
            } as ApiError;
        }

        return await response.json();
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
