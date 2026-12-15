import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: "#202530" },
        headerTintColor: "white",
        tabBarActiveTintColor: "#ffd33d",
        tabBarStyle: { backgroundColor: "#202530" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "StickerSmash",
          tabBarLabel: "Редактор",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="image" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: "О приложении",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="information-circle" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
