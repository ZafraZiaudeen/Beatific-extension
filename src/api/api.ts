import axios from "axios";
import type { AxiosRequestConfig, AxiosResponse, Method } from "axios";
import type { ApiError } from "./types";
import { getPersistedToken, clearPersistedAuth } from "@/utils/persistedAuth";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
    headers: {
        "Content-Type": "application/json",
    },
});

const activeRequests = new Map<string, Promise<AxiosResponse>>();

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
            // Clear persisted auth state on 401
            clearPersistedAuth();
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
        publicApi = false,
        ignoreDuplicateCheck = false,
    } = options;

    const requestKey = `${method}:${url}:${JSON.stringify(params)}:${JSON.stringify(data)}`;

    if (!ignoreDuplicateCheck && activeRequests.has(requestKey)) {
        // Suppress duplicate request logs when working offline
        // Uncomment for debugging: console.log("Duplicate request detected:", url);
        return activeRequests.get(requestKey) as Promise<TResponse>;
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

    try {
        const requestPromise = axiosInstance(config);
        
        if (!ignoreDuplicateCheck) {
            activeRequests.set(requestKey, requestPromise);
        }

        const response = await requestPromise;
        // Uncomment for debugging: console.log(`%c SUCCESS: ${url}`, "color: #0ffaac");
        return response.data;
    } catch (error) {
        // Suppress errors when working offline/without backend
        // Uncomment for debugging: console.log(`%c FAILED: ${url}`, "color: #FF0000");
        
        if (axios.isAxiosError(error)) {
            const apiError: ApiError = {
                message: error.response?.data?.message || error.message || "Request failed",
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
