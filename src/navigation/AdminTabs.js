import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ROSE } from '../utils/colors';
import AdminHome from '../screens/admin/AdminHomeScreen';
import AdminVerificationScreen from '../screens/admin/AdminVerificationScreen.js';
import AdminSecurity from '../screens/admin/AdminSecurityScreen';

const Tab = createBottomTabNavigator();

export default function AdminTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          switch (route.name) {
            case 'Dashboard': iconName = 'trending-up-outline'; break;
            case 'Verificación': iconName = 'checkmark-circle-outline'; break;
            case 'Seguridad': iconName = 'shield-outline'; break;
            default: iconName = 'home-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: ROSE,
        tabBarInactiveTintColor: '#C4A8B4',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: 'rgba(216,27,96,0.1)',
          paddingBottom: 6,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={AdminHome} />
      <Tab.Screen name="Verificación" component={AdminVerificationScreen} />
      <Tab.Screen name="Seguridad" component={AdminSecurity} />
    </Tab.Navigator>
  );
}