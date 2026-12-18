import { useThemeToggle } from "@/hooks/useThemeToggle";
import { Host, Switch } from "@expo/ui/jetpack-compose";
import { View } from "react-native";

export const LightDarkSwitchButton = () => {
  const { isDark, toggleTheme } = useThemeToggle();

  return (
    <View className="">
      <Host matchContents>
        <Switch
          value={isDark}
          onCheckedChange={toggleTheme}
          colors={{
            checkedThumbColor: "#6200EE",
            checkedTrackColor: "#EDE9FE",
            uncheckedThumbColor: "#9CA3AF",
            uncheckedTrackColor: "#F3F4F6",
            uncheckedBorderColor: "#D1D5DB",
          }}
        />
      </Host>
    </View>
  );
};
