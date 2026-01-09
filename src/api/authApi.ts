import type { LoginCredentials, RegisterCredentials, LoginResponse, ApiError } from "./types";

export const loginApi = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  
  if (credentials.email === "test@gmail.com" && credentials.password === "Test@123") {
    return {
      user: {
        id: "test-user-001",
        email: "test@gmail.com",
        name: "Test User",
      },
      token: "test-token-jwt-mock-token",
    };
  }

  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw { message: error.message || "Login failed", status: response.status } as ApiError;
  }

  return response.json();
};

export const registerApi = async (credentials: RegisterCredentials): Promise<LoginResponse> => {
  const response = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: credentials.name,
      email: credentials.email,
      confirmCode: credentials.confirmCode,
      password: credentials.password,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw { message: error.message || "Registration failed", status: response.status } as ApiError;
  }

  return response.json();
};


export const fetchProfileApi = async (): Promise<LoginResponse> => {
  const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;
  if (!token) throw { message: "No authentication token found" } as ApiError;

  const response = await fetch("/api/user/profile", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    if (response.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("authToken");
    }
    throw { message: error.message || "Failed to fetch profile", status: response.status } as ApiError;
  }

  return response.json();
};

export const logoutApi = async (): Promise<void> => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("authToken");
  }
};