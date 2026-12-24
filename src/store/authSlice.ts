import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserProfile, AuthState } from "../types/auth.types";

const initialState: AuthState = {
  user: null,
  isHydrated: false,
  isAuthenticated: false,
  hasCompletedOnboarding: false,
  hasBiometricEnabled: false,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    hydrateBootState: (state, action: PayloadAction<{ hasCompletedOnboarding: boolean; isAuthenticated: boolean }>) => {
      state.hasCompletedOnboarding = action.payload.hasCompletedOnboarding;
      state.isAuthenticated = action.payload.isAuthenticated;
      state.isHydrated = true;
    },
    setSession: (state, action: PayloadAction<UserProfile>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    setOnboardingComplete: (state) => {
      state.hasCompletedOnboarding = true;
    },
    setBiometricEnabled: (state, action: PayloadAction<boolean>) => {
      state.hasBiometricEnabled = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { hydrateBootState, setSession, setOnboardingComplete, setBiometricEnabled, logout } = authSlice.actions;
export default authSlice.reducer;