import type { ApiError } from "@/api/types";

export const serializeError = (error: unknown): ApiError => {
    if (error && typeof error === 'object' && 'message' in error && 'status' in error) {
        return error as ApiError;
    }
    if (error instanceof Error) {
        return { message: error.message, status: 500 };
    }
    return { message: 'An unknown error occurred', status: 500 };
};
