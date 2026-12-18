import { useColorScheme } from "nativewind";

export function useThemeToggle() {
  const { colorScheme, setColorScheme, toggleColorScheme } = useColorScheme();

  return {
    isDark: colorScheme === "dark",
    colorScheme,
    setTheme: (mode: "light" | "dark" | "system") =>setColorScheme(mode),
    toggleTheme: toggleColorScheme,
  };
}