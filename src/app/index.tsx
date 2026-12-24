import { useEffect } from "react";
import { Text, View, Image } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store";
import { hydrateBootState } from "@/store/authSlice";
import { getAccessToken, getOnboardingSeen } from "@/lib/bootStorage";

export default function SplashScreen() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { isHydrated, isAuthenticated, hasCompletedOnboarding } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    let active = true;
    
    const boot = async () => {
      const [seen, token] = await Promise.all([getOnboardingSeen(), getAccessToken()]);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (!active) return;

      dispatch(hydrateBootState({ hasCompletedOnboarding: seen, isAuthenticated: Boolean(token) }));

    }
    boot();

    return () => {
      active = false;
    };
  }, [dispatch]);

  useEffect(() => {
    if (!isHydrated) return;

    if (isAuthenticated) {
      router.replace('/(home)');
    } else if (hasCompletedOnboarding) {
      router.replace('/(auth)/login');
    } else {
      router.replace('/onboarding');
    }
  }, [isHydrated, isAuthenticated, router, hasCompletedOnboarding]);

  return (
    <View className="flex-1 items-center justify-center bg-brand px-6 dark:bg-brand-dark">
      <View className="mb-4 flex-1 items-center justify-center rounded-3xl">
        <Image
        style={{ resizeMode: "contain" }}
        className="w-48 h-48 flex"
        source={require('../../assets/images/Logo-white.png')}
      />
      </View>
    </View>
  );
}

