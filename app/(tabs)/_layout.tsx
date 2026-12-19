import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerStyle: { backgroundColor: '#11273a' },
      headerTintColor: 'white',
      tabBarStyle: { backgroundColor: '#11273a' },
      tabBarActiveTintColor: '#91ebca'
    }}>
      <Tabs.Screen name="index" options={{ title: 'Открытка', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 22 }}>▣</Text> }} />
      <Tabs.Screen name="about" options={{ title: 'О проекте', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 22 }}>ⓘ</Text> }} />
    </Tabs>
  );
}
