import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import { theme } from '../theme';
import DoctorHomeScreen from '../screens/doctor/DoctorHomeScreen';
import PatientsScreen from '../screens/doctor/PatientsScreen';
import ChatScreen from '../screens/doctor/ChatScreen';
import ContentScreen from '../screens/doctor/ContentScreen';
import ProfileScreen from '../screens/patient/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function DoctorTabs() {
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
            Citas: 'calendar', Pacientes: 'users', Chat: 'message-circle',
            Contenido: 'file-text', Perfil: 'user',
          };
          return <Feather name={icons[route.name] as any} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Citas" component={DoctorHomeScreen} />
      <Tab.Screen name="Pacientes" component={PatientsScreen} />
      <Tab.Screen name="Chat" component={ChatScreen} />
      <Tab.Screen name="Contenido" component={ContentScreen} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
