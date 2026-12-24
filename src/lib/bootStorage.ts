import * as SecureStore from "expo-secure-store";

export const ONBOARDING_KEY = process.env.EXPO_PUBLIC_ONBOARDING_KEY || 'default_onboarding_key';
export const ACCESS_TOKEN_KEY = process.env.EXPO_PUBLIC_ACCESS_TOKEN_KEY || 'default_access_token_key';

export const getOnboardingSeen = async (): Promise<boolean> => {
  const value = await SecureStore.getItemAsync(ONBOARDING_KEY);
  return value === 'true';
}

export const setOnboardingSeen = async (seen: boolean): Promise<void> => {
  await SecureStore.setItemAsync(ONBOARDING_KEY, seen ? 'true' : 'false');
}

export const getAccessToken = async (): Promise<string | null> => {
  return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
}

export const setAccessToken = async (token: string | null): Promise<void> => {
  if (token) {
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token);
  } else {
    await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
  }
}