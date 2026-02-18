import Api from "./api";
import type { LoginCredentials, RegisterCredentials, LoginResponse, ApiError } from "./types";
import { getPersistedToken } from "@/utils/persistedAuth";

interface BackendLoginResponse {
  _id: string;
  name: string;
  email: string;
  token: string;
  miscs?: {
    firstTime?: boolean;
    [key: string]: unknown;
  };
}

interface BackendProfileResponse {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  dob?: {
    day: string;
    month: string;
    year: string;
  };
  miscs?: {
    firstTime?: boolean;
    [key: string]: unknown;
  };
  subscriptionStatus: string;
  points: number;
}

const AuthApi = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const url = "/users/login";
    const method = "POST";

    const response = await Api.request<BackendLoginResponse, LoginCredentials>({
      url,
      method,
      data: credentials,
      publicApi: true,
    });

    return {
      user: {
        id: response._id,
        _id: response._id,
        name: response.name,
        email: response.email,
        miscs: response.miscs,
      },
      token: response.token,
    };
  },

  register: async (credentials: RegisterCredentials): Promise<LoginResponse> => {
    const url = "/users";
    const method = "POST";

    const response = await Api.request<BackendLoginResponse>({
      url,
      method,
      data: {
        name: credentials.name,
        email: credentials.email.toLowerCase(),
        password: credentials.password,
      },
      publicApi: true,
    });

    return {
      user: {
        id: response._id,
        _id: response._id,
        name: response.name,
        email: response.email,
      },
      token: response.token,
    };
  },

  sendConfirmEmailCode: async (email: string): Promise<{ success: boolean; message: string }> => {
    const url = "/users/send-confirm-email";
    const method = "POST";

    return Api.request({ url, method, data: { email: email.toLowerCase() }, publicApi: true });
  },

  verifyEmailCode: async (
    email: string,
    code: string
  ): Promise<{ success: boolean; message: string }> => {
    const url = "/users/verify-email-code";
    const method = "POST";

    return Api.request({
      url,
      method,
      data: { email: email.toLowerCase(), code },
      publicApi: true,
    });
  },

  fetchProfile: async (): Promise<LoginResponse> => {
    const token = getPersistedToken();
    if (!token) throw { message: "No authentication token found" } as ApiError;

    const url = "/users/me";
    const method = "GET";

    const response = await Api.request<BackendProfileResponse>({ url, method });

    return {
      user: {
        id: response.id,
        _id: response.id,
        name: response.name,
        email: response.email,
        emailVerified: response.emailVerified,
        points: response.points,
        miscs: response.miscs,
      },
      token: token,
    };
  },

  updateMiscs: async (miscs: Record<string, unknown>): Promise<void> => {
    const url = "/users/miscs";
    const method = "PUT";

    return Api.request({ url, method, data: miscs });
  },

  logout: async (): Promise<void> => {
    localStorage.removeItem("authToken");
  },

  forgotPassword: async (email: string): Promise<{ message: string }> => {
    const url = `/common/reset-password/${encodeURIComponent(email.toLowerCase())}`;
    const method = "POST";

    return Api.request({ url, method, publicApi: true });
  },

  resetPassword: async (
    email: string,
    password: string,
    confirmPassword: string
  ): Promise<{ success: boolean; message: string }> => {
    const url = "/users/resetPassword";
    const method = "POST";

    return Api.request({
      url,
      method,
      data: { email: email.toLowerCase(), password, confirmPassword },
      publicApi: true,
    });
  },

  changePasswordWithToken: async (
    email: string,
    password: string,
    confirmPassword: string,
    token: string
  ): Promise<{ success: boolean; message: string }> => {
    const url = "/users/resetPassword";
    const method = "POST";

    return Api.request({
      url,
      method,
      data: { email: email.toLowerCase(), password, confirmPassword },
      customHeaders: {
        Authorization: `Bearer ${token}`,
      },
      publicApi: true,
    });
  },

  changePassword: async (
    email: string,
    password: string,
    token: string
  ): Promise<{ message: string }> => {
    const url = "/common/change-password";
    const method = "POST";

    return Api.request({
      url,
      method,
      data: { email: email.toLowerCase(), password, token },
      publicApi: true,
    });
  },

  checkAccount: async (email: string): Promise<{ message: string; emailVerified?: boolean }> => {
    const url = "/common/check-account";
    const method = "POST";

    return Api.request({ url, method, data: { email: email.toLowerCase() }, publicApi: true });
  },
};

export default AuthApi;
