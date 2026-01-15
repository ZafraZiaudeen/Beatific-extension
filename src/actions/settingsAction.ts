import { createAsyncThunk } from "@reduxjs/toolkit";
import { updateProfileApi, updatePasswordApi } from "../api/settingsApi";
import type {
    UpdateProfileCredentials,
    UpdatePasswordCredentials,
    UpdateProfileResponse,
    UpdatePasswordResponse,
    ApiError,
} from "@/api/types";

const serializeError = (error: unknown): ApiError => {
    if (error && typeof error === 'object' && 'message' in error && 'status' in error) {
        return error as ApiError;
    }
    if (error instanceof Error) {
        return { message: error.message, status: 500 };
    }
    return { message: 'An unknown error occurred', status: 500 };
};

export const updateUserProfile = createAsyncThunk<
    UpdateProfileResponse,
    UpdateProfileCredentials,
    { rejectValue: ApiError }
>("settings/updateProfile", async (credentials, { rejectWithValue }) => {
    try {
        const data = await updateProfileApi(credentials);
        return data;
    } catch (error) {
        return rejectWithValue(serializeError(error));
    }
});

export const updateUserPassword = createAsyncThunk<
    UpdatePasswordResponse,
    UpdatePasswordCredentials,
    { rejectValue: ApiError }
>("settings/updatePassword", async (credentials, { rejectWithValue }) => {
    try {
        const data = await updatePasswordApi(credentials);
        return data;
    } catch (error) {
        return rejectWithValue(serializeError(error));
    }
});
