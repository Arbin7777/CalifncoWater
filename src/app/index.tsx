
import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function AppTabs() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#087FC1',
        tabBarInactiveTintColor: '#8293A5',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E8EEF4',
          height: 65,
          paddingBottom: 8,
          paddingTop: 6,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 21, color }}>⌂</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 21, color }}>▦</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 21, color }}>🛒</Text>
          ),
        }}
      />
    </Tabs>
  );
}
