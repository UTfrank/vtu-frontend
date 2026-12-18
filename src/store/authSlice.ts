import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserProfile, AuthState } from "../types/auth.types";

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  hasCompletedOnboarding: false,
  hasBiometricEnabled: false,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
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

export const { setSession, setOnboardingComplete, setBiometricEnabled, logout } = authSlice.actions;
export default authSlice.reducer;