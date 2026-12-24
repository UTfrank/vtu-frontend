import { OnboardingSlides } from "@/data/onboarding";
import { setOnboardingSeen } from "@/lib/bootStorage";
import { AppDispatch } from "@/store";
import { setOnboardingComplete } from "@/store/authSlice";
import { OnboardingSlide } from "@/types/onboarding.types";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Image,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
  type ListRenderItem,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSharedValue } from "react-native-reanimated";
import {
  Carousel,
  Pagination,
  type CarouselRef,
} from "react-native-reanimated-carousel";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";

interface CarouselScrollToOptions {
  index: number; // required in-range raw-data index
  animated?: boolean; // default true
}

const Onboarding = () => {
  const { width, height } = useWindowDimensions();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const listRef = useRef<CarouselRef>(null);
  const progress = useSharedValue(0);
  const scrollOffsetValue = useSharedValue<number>(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const isLastSlide = activeIndex === OnboardingSlides.length - 1;

  const finishTo = async (target: "/(auth)/register" | "/(auth)/login") => {
    await setOnboardingSeen(true);
    dispatch(setOnboardingComplete());
    router.replace(target);
  };

  const handleNext = () => {
    listRef.current?.next({ animated: true });
  };

  const handleSkip = () => {
    void finishTo("/(auth)/register");
  };

  const RenderItem: ListRenderItem<OnboardingSlide> = ({ item }) => {
    return (
      <View className="h-[400px] flex justify-center items-start gap-y-6">
        <View className="p-0">
          <Image
            style={{ width: width - 42, resizeMode: "contain" }}
            className="h-auto flex m-0"
            source={item.image}
          />
        </View>
        <View style={{ width }} className="flex items-center">
          <View className="flex gap-y-2 px-2 w-8/12">
            <Text className="text-surface-dark dark:text-surface-light text-[28px] font-bold flex text-center font-plusJakartaSans-bold">
              {item.title}
            </Text>
            <Text className="text-brand-soft-dark dark:text-brand-soft text-sm font-normal text-center font-inter-medium">
              {item.description}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={{ height: height + 40 }}
      className="bg-brand-soft dark:bg-canvas-dark px-4 py-6 flex-1 items-center justify-between"
    >
      <View className="w-full flex flex-row justify-between items-center">
        <Image
          style={{ resizeMode: "contain" }}
          className="w-32 h-10"
          source={require("../../assets/images/Logo.png")}
        />
        <TouchableOpacity onPress={handleSkip}>
          <Text className="text-brand-soft-dark dark:text-surface-light text-sm font-semibold font-inter-regular">
            Skip
          </Text>
        </TouchableOpacity>
      </View>

      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={{ flex: 1, justifyContent: "center" }}>
          <Carousel
            ref={listRef}
            keyExtractor={(item) => item.id}
            style={{ width: width - 40, height: 500 }}
            data={OnboardingSlides}
            scrollOffsetValue={scrollOffsetValue}
            onSnapToItem={(index) => setActiveIndex(index)}
            renderItem={RenderItem}
            progress={progress}
          />
        </View>
      </GestureHandlerRootView>
      <View className="w-full gap-y-4">
        <Pagination
          count={OnboardingSlides.length}
          progress={progress}
          onPress={(index) =>
            listRef.current?.scrollTo({ index, animated: true })
          }
          containerStyle={{ rowGap: 1, marginHorizontal: "auto" }}
          dotStyle={{
            backgroundColor: "#CBD5E1",
            width: 8,
            height: 8,
            borderRadius: 50,
          }}
          activeDotStyle={{ backgroundColor: "#1D4ED8", width: 24 }}
        />

        <View className="w-full">
          {isLastSlide ? (
            <View className="gap-y-2">
              <TouchableOpacity
                onPress={() => router.replace("/(auth)/register")}
                className="py-3 rounded-full bg-brand"
              >
                <Text className="text-center text-brand-soft font-inter-medium font-semibold">
                  Create Account
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => router.replace("/(auth)/login")}
                className="py-3 rounded-full bg-brand-soft"
              >
                <Text className="text-center text-brand font-inter-medium font-semibold">
                  Login
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              onPress={handleNext}
              className="py-3 rounded-full bg-brand"
            >
              <Text className="text-center text-brand-soft font-inter-medium font-semibold">
                Next
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Onboarding;
