export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  kycTier: number;
  hasTransactionPin: boolean;
}

export interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  hasBiometricEnabled: boolean;
}