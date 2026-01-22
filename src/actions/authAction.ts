import { createAsyncThunk } from "@reduxjs/toolkit";
import AuthApi from "../api/authApi";
import type { LoginCredentials, LoginResponse, ApiError, RegisterCredentials } from "@/api/types";
import { serializeError } from "@/utils/errorSerializer";

export const loginUser = createAsyncThunk<
  LoginResponse,
  LoginCredentials,
  { rejectValue: ApiError }
>("auth/login", async (credentials, { rejectWithValue }) => {
  try {
    const data = await AuthApi.login(credentials);
    return {
      user: data.user,
      token: data.token,
    };
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});

export const registerUser = createAsyncThunk<
  LoginResponse,
  RegisterCredentials,
  { rejectValue: ApiError }
>("auth/register", async (credentials, { rejectWithValue }) => {
  try {
    const data = await AuthApi.register(credentials);
    return data;
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});

export const fetchUserProfile = createAsyncThunk<LoginResponse, void, { rejectValue: ApiError }>(
  "auth/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const data = await AuthApi.fetchProfile();
      return data;
    } catch (error) {
      return rejectWithValue(serializeError(error));
    }
  }
);

export const logoutUser = createAsyncThunk<void, void>("auth/logout", async () => {
  await AuthApi.logout();
});

export const updateUserMiscs = createAsyncThunk<
  Record<string, unknown>,
  Record<string, unknown>,
  { rejectValue: ApiError }
>("auth/updateMiscs", async (miscs, { rejectWithValue }) => {
  try {
    await AuthApi.updateMiscs({ miscs });
    return miscs;
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});
