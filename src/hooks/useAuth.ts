import { useAppSelector } from "@/api/hooks";
import { getPersistedToken } from "@/utils/persistedAuth";

export const useAuthToken = (): string | null => {
  const tokenFromState = useAppSelector((state) => state.auth.token);
  if (!tokenFromState) {
    return getPersistedToken();
  }

  return tokenFromState;
};

export const useIsAuthenticated = (): boolean => {
  const isAuthFromState = useAppSelector((state) => state.auth.isAuthenticated);
  const token = useAuthToken();

  return isAuthFromState || !!token;
};

export const useAuthUser = () => {
  return useAppSelector((state) => state.auth.user);
};

export const useAuthLoading = (): boolean => {
  return useAppSelector((state) => state.auth.loading);
};

export const useAuthError = (): string | null => {
  return useAppSelector((state) => state.auth.error);
};
