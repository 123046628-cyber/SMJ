import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ROSE } from '../utils/colors';
import DoctorHome from '../screens/doctor/DoctorHomeScreen';
import DoctorPatients from '../screens/doctor/DoctorPatientsScreen';
import DoctorChat from '../screens/doctor/DoctorChatScreen';
import DoctorContent from '../screens/doctor/DoctorContentScreen';
import DoctorProfile from '../screens/patient/PatientProfileScreen';

const Tab = createBottomTabNavigator();

export default function DoctorTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          switch (route.name) {
            case 'Citas': iconName = 'calendar-outline'; break;
            case 'Pacientes': iconName = 'people-outline'; break;
            case 'Chat': iconName = 'chatbubbles-outline'; break;
            case 'Contenido': iconName = 'document-text-outline'; break;
            case 'Perfil': iconName = 'person-outline'; break;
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
      <Tab.Screen name="Citas" component={DoctorHome} />
      <Tab.Screen name="Pacientes" component={DoctorPatients} />
      <Tab.Screen name="Chat" component={DoctorChat} />
      <Tab.Screen name="Contenido" component={DoctorContent} />
      <Tab.Screen name="Perfil" component={DoctorProfile} />
    </Tab.Navigator>
  );
}