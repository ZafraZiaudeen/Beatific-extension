import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginApi, fetchProfileApi, logoutApi } from "../api/authApi";
import type { LoginCredentials, LoginResponse, ApiError } from "@/api/types";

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
    return rejectWithValue(error as ApiError);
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
    return rejectWithValue(error as ApiError);
  }
});

export const logoutUser = createAsyncThunk<void, void>("auth/logout", async () => {
  await logoutApi();
});