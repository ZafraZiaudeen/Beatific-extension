import { createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { loginUser, registerUser, fetchUserProfile, logoutUser } from "@/actions/authAction";
import { setAuthToken } from "@/api/api";
import type { RootState } from "@/api/store";
import { closeAllPanels } from "@/slices/uiSlice";
import { clearPersistedAuth } from "@/utils/persistedAuth";

export const authListenerMiddleware = createListenerMiddleware();

authListenerMiddleware.startListening({
  matcher: isAnyOf(loginUser.fulfilled, registerUser.fulfilled, fetchUserProfile.fulfilled),
  effect: (_action, listenerApi) => {
    const state = listenerApi.getState() as RootState;
    const token = state.auth.token;

    if (token) {
      setAuthToken(token);
    }
  },
});

authListenerMiddleware.startListening({
  matcher: isAnyOf(logoutUser.fulfilled, logoutUser.rejected),
  effect: (_action, listenerApi) => {
    setAuthToken(null);
    clearPersistedAuth();
    try {
      listenerApi.dispatch(closeAllPanels());
    } catch {
      // swallow dispatch errors to avoid breaking logout flow
    }
  },
});
