import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginApi, fetchProfileApi, logoutApi,registerApi } from "../api/authApi";
import type { LoginCredentials, LoginResponse, ApiError,RegisterCredentials } from "@/api/types";

const serializeError = (error: unknown): ApiError => {
    if (error && typeof error === 'object' && 'message' in error && 'status' in error) {
        return error as ApiError;
    }
    if (error instanceof Error) {
        return { message: error.message, status: 500 };
    }
    return { message: 'An unknown error occurred', status: 500 };
};

export const loginUser = createAsyncThunk<
  LoginResponse,
  LoginCredentials,
  { rejectValue: ApiError }
>("auth/login", async (credentials, { rejectWithValue }) => {
  try {
    const data = await loginApi(credentials);

    if (data.token && typeof window !== "undefined") {
      localStorage.setItem("authToken", data.token);
    }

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
    const data = await registerApi(credentials);
    if (data.token && typeof window !== "undefined") {
      localStorage.setItem("authToken", data.token);
    }
    return data;
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});

export const fetchUserProfile = createAsyncThunk<
  LoginResponse,
  void,
  { rejectValue: ApiError }
>("auth/fetchProfile", async (_, { rejectWithValue }) => {
  try {
    return await fetchProfileApi();
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});

export const logoutUser = createAsyncThunk<void, void>("auth/logout", async () => {
  await logoutApi();
});