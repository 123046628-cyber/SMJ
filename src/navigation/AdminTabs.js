import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import { theme } from '../theme';
import AdminHomeScreen from '../screens/admin/AdminHomeScreen';
import VerificationScreen from '../screens/admin/VerificationScreen';
import SecurityScreen from '../screens/admin/SecurityScreen';

const Tab = createBottomTabNavigator();

export default function AdminTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: '#C4A8B4',
        tabBarLabelStyle: { fontSize: 10, fontWeight: '700', marginBottom: 4 },
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopColor: theme.colors.border,
          height: 80, paddingTop: 8,
        },
        tabBarIcon: ({ color }) => {
          const icons: Record<string, string> = {
            Dashboard: 'trending-up', Verificación: 'user-check', Seguridad: 'shield',
          };
          return <Feather name={icons[route.name] as any} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={AdminHomeScreen} />
      <Tab.Screen name="Verificación" component={VerificationScreen} />
      <Tab.Screen name="Seguridad" component={SecurityScreen} />
    </Tab.Navigator>
  );
}