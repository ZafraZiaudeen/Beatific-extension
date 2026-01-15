import { createAsyncThunk } from "@reduxjs/toolkit";
import { updateProfileApi, updatePasswordApi } from "../api/settingsApi";
import type {
    UpdateProfileCredentials,
    UpdatePasswordCredentials,
    UpdateProfileResponse,
    UpdatePasswordResponse,
    ApiError,
} from "@/api/types";
import { serializeError } from "@/utils/errorSerializer";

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
