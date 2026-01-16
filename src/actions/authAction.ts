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

    if (data.token && typeof window !== "undefined") {
      localStorage.setItem("authToken", data.token);
      // Store user data for API calls that need userId
      localStorage.setItem("user", JSON.stringify(data.user));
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
    const data = await AuthApi.register(credentials);
    if (data.token && typeof window !== "undefined") {
      localStorage.setItem("authToken", data.token);
      // Store user data for API calls that need userId
      localStorage.setItem("user", JSON.stringify(data.user));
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
    const data = await AuthApi.fetchProfile();
    // Update stored user data
    if (data.user && typeof window !== "undefined") {
      localStorage.setItem("user", JSON.stringify(data.user));
    }
    return data;
  } catch (error) {
    return rejectWithValue(serializeError(error));
  }
});

export const logoutUser = createAsyncThunk<void, void>("auth/logout", async () => {
  await AuthApi.logout();
  // Clear user data
  localStorage.removeItem("user");
});