import { Tabs } from "expo-router";
import { Text } from "react-native";
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: "#25292e" },
        headerTintColor: "white",
        tabBarActiveTintColor: "#ffd33d",
        tabBarStyle: { backgroundColor: "#25292e" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "StickerSmash", tabBarIcon: () => <Text>📷</Text> }}
      />
      <Tabs.Screen
        name="about"
        options={{ title: "О приложении", tabBarIcon: () => <Text>💡</Text> }}
      />
    </Tabs>
  );
}
