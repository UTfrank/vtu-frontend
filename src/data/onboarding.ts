import { OnboardingSlide } from "@/types/onboarding.types";

export const OnboardingSlides: OnboardingSlide[] = [
  {
    id: "slide1",
    title: "Top Up Airtime & Data in Seconds.",
    description: "Pick your network, grab the right data plan, and stay connected anytime without stress.",
    image: require("../../assets/images/slide-1.png"),
  },
  {
    id: "slide2",
    title: "Verify Meter & Bill Details First.",
    description: "Check customer details before you pay, get instant electricity tokens, and share receipts easily.",
    image: require("../../assets/images/slide-2.png"),
  },
  {
    id: "slide3",
    title: "Your Wallet, Protected & Clear.",
    description: "Fund with ease, confirm orders with a 4-digit PIN, and get automatic refunds if a network stalls.",
    image: require("../../assets/images/slide-3.png"),
  },
]