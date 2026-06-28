import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import AuthStack from './AuthStack';
import PatientTabs from './PatientTabs';
import DoctorTabs from './DoctorTabs';
import AdminTabs from './AdminTabs';

export default function AppNavigator() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return null;
  }

  if (!user) {
    return <AuthStack />;
  }

  switch (user.role) {
    case 'patient':
      return <PatientTabs />;
    case 'doctor':
      return <DoctorTabs />;
    case 'admin':
      return <AdminTabs />;
    default:
      return <AuthStack />;
  }
}