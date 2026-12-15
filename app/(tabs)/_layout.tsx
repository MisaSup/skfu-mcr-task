import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerStyle: { backgroundColor: '#25292e' },
      headerTintColor: 'white',
      tabBarStyle: { backgroundColor: '#25292e' },
      tabBarActiveTintColor: '#ffd33d'
    }}>
      <Tabs.Screen name="index" options={{ title: 'Фото', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 22 }}>▣</Text> }} />
      <Tabs.Screen name="about" options={{ title: 'О проекте', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 22 }}>ⓘ</Text> }} />
    </Tabs>
  );
}
