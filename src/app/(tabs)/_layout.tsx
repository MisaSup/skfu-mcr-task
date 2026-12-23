import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#38bdf8", headerStyle: { backgroundColor: "#1e242b" }, headerShadowVisible: false, headerTintColor: "#fff", tabBarStyle: { backgroundColor: "#1e242b" } }}>
      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? "home-sharp" : "home-outline"} color={typeof color === "string" ? color : undefined} size={24} /> }} />
      <Tabs.Screen name="about" options={{ title: "About", tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? "information-circle" : "information-circle-outline"} color={typeof color === "string" ? color : undefined} size={24} /> }} />
    </Tabs>
  );
}
