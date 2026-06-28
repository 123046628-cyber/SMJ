import React, { useState, useContext } from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Image, Alert} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { AuthContext } from '../../context/AuthContext';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import StatusBarCustom from '../../components/common/StatusBarCustom';
import { users } from '../../data/users';
import { TextInput } from 'react-native-gesture-handler';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);

  const handleLogin = () => {
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );
    if (foundUser) {
      login(foundUser);
    } else {
      Alert.alert('Error', 'Correo o contraseña incorrectos');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="heart" size={28} color="#fff" />
        </View>
        <Text style={styles.title}>Bienvenida/o</Text>
        <Text style={styles.subtitle}>Inicia sesión para continuar</Text>
      </View>

      <View style={styles.card}>
        <Input
        label="Correo electrónico"
        placeholder="correo@ejemplo.com"
        value={email}
        onChangeText={setEmail}
        leftIcon="person-outline"
        keyboardType="email-address"
      />

        <Input
          label="Contraseña"
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          leftIcon="lock-closed-outline"
        />
        <TouchableOpacity style={styles.forgot}>
          <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>
        </TouchableOpacity>
      </View>

      <Button title="Iniciar sesión" onPress={handleLogin} />

      <View style={styles.dividerContainer}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>o continúa con</Text>
        <View style={styles.divider} />
      </View>

      <TouchableOpacity style={styles.googleButton}>
        <Image
          source={{ uri: 'https://www.google.com/favicon.ico' }}
          style={styles.googleIcon}
        />
        <Text style={styles.googleText}>Continuar con Google</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.registerLink}
        onPress={() => navigation.navigate('Register')}
      >
        <Text style={styles.registerText}>
          ¿No tienes cuenta?{' '}
          <Text style={styles.registerHighlight}>Crear cuenta</Text>
        </Text>
      </TouchableOpacity>

      <View style={styles.demoHint}>
        <Text style={styles.demoText}>
          <Text style={styles.demoBold}>Para pruebas:</Text> usar "ana@example.com" (paciente), "doctor@example.com" (médico) o "admin@example.com" (admin) con contraseña "123456"
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PINK_BG,
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  header: {
    marginBottom: 24,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: ROSE,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: PRIMARY_DARK,
    marginTop: 4,
  },
  subtitle: {
    fontSize: 14,
    color: GRAY,
    marginTop: 4,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: ROSE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginTop: 8,
  },
  forgotText: {
    fontSize: 12,
    fontWeight: '600',
    color: ROSE,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(216,27,96,0.15)',
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 12,
    color: GRAY,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: 'rgba(216,27,96,0.2)',
    marginBottom: 20,
  },
  googleIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
  },
  googleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1023',
  },
  registerLink: {
    marginTop: 8,
  },
  registerText: {
    textAlign: 'center',
    fontSize: 14,
    color: GRAY,
  },
  registerHighlight: {
    fontWeight: '700',
    color: ROSE,
  },
  demoHint: {
    backgroundColor: '#FCE4EC',
    borderRadius: 16,
    padding: 12,
    marginTop: 12,
  },
  demoText: {
    textAlign: 'center',
    fontSize: 12,
    color: PRIMARY_DARK,
  },
  demoBold: {
    fontWeight: 'bold',
  },
});