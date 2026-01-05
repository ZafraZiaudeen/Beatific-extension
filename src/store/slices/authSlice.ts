import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { AuthState, LoginCredentials, LoginResponse, ApiError } from "../types";
const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
  isAuthenticated: false,
};

const getAuthToken = (): string | null => {
  if (typeof window === "undefined") return null; // SSR safety
  return localStorage.getItem("authToken");
};

const setAuthToken = (token: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("authToken", token);
  }
};

const clearAuthToken = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("authToken");
  }
};

export const loginUser = createAsyncThunk<
  LoginResponse,
  LoginCredentials,
  { rejectValue: ApiError }
>("auth/login", async (credentials, { rejectWithValue }) => {
  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      return rejectWithValue({
        message: error.message || "Login failed",
        status: response.status,
      });
    }

    const data: LoginResponse = await response.json();

    if (data.token) {
      setAuthToken(data.token);
    }

    return data;
  } catch (error) {
    return rejectWithValue({
      message: error instanceof Error ? error.message : "Network error",
    });
  }
});

export const logoutUser = createAsyncThunk<void, void>("auth/logout", async () => {
  try {
    // await fetch("/api/auth/logout", { method: "POST" });
  } finally {
    clearAuthToken();
  }
});

export const fetchUserProfile = createAsyncThunk<
  LoginResponse,
  void,
  { rejectValue: ApiError }
>("auth/fetchProfile", async (_, { rejectWithValue }) => {
  try {
    const token = getAuthToken();
    if (!token) {
      return rejectWithValue({ message: "No authentication token found" });
    }

    const response = await fetch("/api/user/profile", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      // If 401, token likely expired/invalid
      if (response.status === 401) clearAuthToken();
      return rejectWithValue({
        message: error.message || "Failed to fetch profile",
        status: response.status,
      });
    }

    const data: LoginResponse = await response.json();
    return data;
  } catch (error) {
    return rejectWithValue({
      message: error instanceof Error ? error.message : "Network error",
    });
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setUser: (state, action: PayloadAction<LoginResponse>) => {
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.error = null;
      if (action.payload.token) {
        setAuthToken(action.payload.token);
      }
    },
    clearAuth: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.loading = false;
      clearAuthToken();
    },
  },
 extraReducers: (builder) => {
  // Login
  builder
    .addCase(loginUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(loginUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.error = null;
    })
    .addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || "Login failed";
      state.isAuthenticated = false;
    })

    // Logout
    .addCase(logoutUser.pending, (state) => {
      state.loading = true;
    })
    .addCase(logoutUser.fulfilled, (state) => {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    })
    .addCase(logoutUser.rejected, (state) => {
      state.loading = false;
      state.error = "Logout failed";
    })

    // Fetch user profile
    .addCase(fetchUserProfile.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchUserProfile.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.error = null;
    })
    .addCase(fetchUserProfile.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || "Failed to fetch profile";
      state.isAuthenticated = false;
    });
},
});

export const { clearError, setUser, clearAuth } = authSlice.actions;
export default authSlice.reducer;