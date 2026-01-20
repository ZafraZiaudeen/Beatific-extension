import { createAsyncThunk } from "@reduxjs/toolkit";
import SettingsService from "../services/settingsService";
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
        const data = await SettingsService.updateProfile(credentials);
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
        const data = await SettingsService.updatePassword(credentials);
        return data;
    } catch (error) {
        return rejectWithValue(serializeError(error));
    }
});
