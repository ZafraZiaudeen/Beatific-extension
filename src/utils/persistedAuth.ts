interface PersistedUser {
  id?: string;
  _id?: string;
  name?: string;
  email?: string;
  emailVerified?: boolean;
  points?: number;
  miscs?: {
    firstTime?: boolean;
    [key: string]: unknown;
  };
}

interface PersistedAuthState {
  user: PersistedUser | null;
  token: string | null;
  isAuthenticated: boolean;
}

export const getPersistedAuthState = (): PersistedAuthState | null => {
  try {
    const persistedAuth = localStorage.getItem("persist:auth");
    if (persistedAuth) {
      const authState = JSON.parse(persistedAuth);
      return {
        user: JSON.parse(authState.user),
        token: JSON.parse(authState.token),
        isAuthenticated: JSON.parse(authState.isAuthenticated),
      };
    }
    return null;
  } catch {
    return null;
  }
};

export const getPersistedUser = (): PersistedUser | null => {
  const authState = getPersistedAuthState();
  return authState?.user || null;
};

export const getPersistedToken = (): string | null => {
  const authState = getPersistedAuthState();
  return authState?.token || null;
};

export const getPersistedUserId = (): string | null => {
  const user = getPersistedUser();
  return user?.id || user?._id || null;
};

export const getPersistedUserName = (): string | null => {
  const user = getPersistedUser();
  return user?.name || null;
};

export const getPersistedUserEmail = (): string | null => {
  const user = getPersistedUser();
  return user?.email || null;
};

export const clearPersistedAuth = (): void => {
  localStorage.removeItem("persist:auth");
};

export const setPersistedToken = (token: string): void => {
  try {
    const persistedAuth = localStorage.getItem("persist:auth");
    if (persistedAuth) {
      const authState = JSON.parse(persistedAuth);
      authState.token = JSON.stringify(token);
      localStorage.setItem("persist:auth", JSON.stringify(authState));
    } else {
      const newAuthState = {
        user: JSON.stringify(null),
        token: JSON.stringify(token),
        isAuthenticated: JSON.stringify(true),
        loading: JSON.stringify(false),
        error: JSON.stringify(null),
      };
      localStorage.setItem("persist:auth", JSON.stringify(newAuthState));
    }
  } catch (error) {
    console.error("Failed to set persisted token:", error);
  }
};
