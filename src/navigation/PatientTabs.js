import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ROSE } from '../utils/colors';
import PatientHome from '../screens/patient/PatientHomeScreen';
import PatientSpecialists from '../screens/patient/PatientSpecialistsScreen';
import PatientAppointments from '../screens/patient/PatientAppointmentsScreen';
import PatientArticles from '../screens/patient/PatientArticlesScreen';
import PatientProfile from '../screens/patient/PatientProfileScreen';

const Tab = createBottomTabNavigator();

export default function PatientTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          switch (route.name) {
            case 'Inicio': iconName = 'home-outline'; break;
            case 'Médicos': iconName = 'medkit-outline'; break;
            case 'Citas': iconName = 'calendar-outline'; break;
            case 'Artículos': iconName = 'book-outline'; break;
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
      <Tab.Screen name="Inicio" component={PatientHome} />
      <Tab.Screen name="Médicos" component={PatientSpecialists} />
      <Tab.Screen name="Citas" component={PatientAppointments} />
      <Tab.Screen name="Artículos" component={PatientArticles} />
      <Tab.Screen name="Perfil" component={PatientProfile} />
    </Tab.Navigator>
  );
}