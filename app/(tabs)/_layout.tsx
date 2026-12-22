import { Tabs } from "expo-router";
import { Text } from "react-native";
export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#006b75",
        headerTintColor: "#17354a",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "StickerSmash", tabBarIcon: () => <Text>✎</Text> }}
      />
      <Tabs.Screen
        name="about"
        options={{ title: "Помощь", tabBarIcon: () => <Text>ⓘ</Text> }}
      />
    </Tabs>
  );
}
