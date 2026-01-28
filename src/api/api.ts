import axios from "axios";
import type { AxiosRequestConfig, AxiosResponse, Method } from "axios";
import type { ApiError } from "./types";
import { getPersistedToken, clearPersistedAuth } from "@/utils/persistedAuth";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:9000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

const activeRequests = new Map<string, Promise<AxiosResponse>>();

export const setAuthToken = (token: string | null): void => {
  if (token) {
    axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete axiosInstance.defaults.headers.common.Authorization;
  }
};

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getPersistedToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const errorMessage =
        typeof error.response?.data === "string"
          ? error.response.data
          : error.response?.data?.message;

      const lowerMsg = (errorMessage || "").toString().toLowerCase();

      const isTokenIssue =
        lowerMsg.includes("token") ||
        lowerMsg.includes("expired") ||
        lowerMsg.includes("invalid") ||
        lowerMsg.includes("unauthorized");

      const isPasswordValidationError = lowerMsg.includes("correct password");

      if (!isPasswordValidationError && isTokenIssue) {
        clearPersistedAuth();
      } else {
        console.warn("Received 401 but not clearing persisted auth:", errorMessage);
      }
    }
    return Promise.reject(error);
  }
);

export interface RequestOptions<T = unknown> {
  url: string;
  method?: Method;
  data?: T;
  params?: Record<string, unknown>;
  headers?: Record<string, string>;
  customHeaders?: Record<string, string>;
  publicApi?: boolean;
  ignoreDuplicateCheck?: boolean;
}

export const request = async <TResponse, TBody = unknown>(
  options: RequestOptions<TBody>
): Promise<TResponse> => {
  const {
    url,
    method = "GET",
    data,
    params,
    headers: additionalHeaders,
    customHeaders,
    publicApi = false,
    ignoreDuplicateCheck = false,
  } = options;

  const requestKey = `${method}:${url}:${JSON.stringify(params)}:${JSON.stringify(data)}`;

  if (!ignoreDuplicateCheck && activeRequests.has(requestKey)) {
    const response = await activeRequests.get(requestKey)!;
    return response.data;
  }

  const config: AxiosRequestConfig = {
    url,
    method,
    params,
    data,
    headers: additionalHeaders,
  };

  if (publicApi) {
    config.headers = {
      ...config.headers,
      Authorization: undefined,
    };
  }

  if (customHeaders) {
    config.headers = {
      ...config.headers,
      ...customHeaders,
    };
  }

  try {
    const requestPromise = axiosInstance(config);

    if (!ignoreDuplicateCheck) {
      activeRequests.set(requestKey, requestPromise);
    }

    const response = await requestPromise;
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      let errorMessage = "Request failed";
      if (error.response?.data) {
        if (typeof error.response.data === "object" && error.response.data.message) {
          errorMessage = error.response.data.message;
        } else if (typeof error.response.data === "string") {
          errorMessage = error.response.data;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }

      const apiError: ApiError = {
        message: errorMessage,
        status: error.response?.status,
      };
      throw apiError;
    }

    throw {
      message: "Network error. Please check your connection.",
      status: 0,
    } as ApiError;
  } finally {
    activeRequests.delete(requestKey);
  }
};

export const get = <TResponse>(
  url: string,
  params?: Record<string, unknown>,
  options?: Partial<RequestOptions>
): Promise<TResponse> => {
  return request<TResponse>({ url, method: "GET", params, ...options });
};

export const post = <TResponse, TBody = unknown>(
  url: string,
  data?: TBody,
  options?: Partial<RequestOptions<TBody>>
): Promise<TResponse> => {
  return request<TResponse, TBody>({ url, method: "POST", data, ...options });
};

export const put = <TResponse, TBody = unknown>(
  url: string,
  data?: TBody,
  options?: Partial<RequestOptions<TBody>>
): Promise<TResponse> => {
  return request<TResponse, TBody>({ url, method: "PUT", data, ...options });
};

export const patch = <TResponse, TBody = unknown>(
  url: string,
  data?: TBody,
  options?: Partial<RequestOptions<TBody>>
): Promise<TResponse> => {
  return request<TResponse, TBody>({ url, method: "PATCH", data, ...options });
};

export const del = <TResponse>(
  url: string,
  options?: Partial<RequestOptions>
): Promise<TResponse> => {
  return request<TResponse>({ url, method: "DELETE", ...options });
};

const Api = { request, get, post, put, patch, del };

export default Api;
