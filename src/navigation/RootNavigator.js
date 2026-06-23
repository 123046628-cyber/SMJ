import React, { useState } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from '../screens/auth/SplashScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import PatientTabs from './PatientTabs';
import DoctorTabs from './DoctorTabs';
import AdminTabs from './AdminTabs';

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  PatientTabs: undefined;
  DoctorTabs: undefined;
  AdminTabs: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}
      initialRouteName="Splash">
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="PatientTabs" component={PatientTabs} />
      <Stack.Screen name="DoctorTabs" component={DoctorTabs} />
      <Stack.Screen name="AdminTabs" component={AdminTabs} />
    </Stack.Navigator>
  );
}