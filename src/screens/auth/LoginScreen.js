import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { theme } from '../../theme';
import PrimaryButton from '../../components/PrimaryButton';
import InputField from '../../components/InputField';
import type { NativeStackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email.includes('doctor')) navigation.replace('DoctorTabs');
    else if (email.includes('admin')) navigation.replace('AdminTabs');
    else navigation.replace('PatientTabs');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoBox}>
              <Feather name="heart" size={24} color="#fff" />
            </View>
            <Text style={styles.title}>Bienvenida/o</Text>
            <Text style={styles.subtitle}>Inicia sesión para continuar</Text>
          </View>

          {/* Card */}
          <View style={styles.card}>
            <InputField
              label="Correo electrónico"
              placeholder="correo@ejemplo.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              icon="mail"
            />
            <InputField
              label="Contraseña"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            <TouchableOpacity style={{ alignSelf: 'flex-end' }}>
              <Text style={styles.forgot}>¿Olvidaste tu contraseña?</Text>
            </TouchableOpacity>
          </View>

          <PrimaryButton label="Iniciar sesión" onPress={handleLogin} />

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>o continúa con</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity style={styles.googleBtn}>
            <Text style={styles.googleText}>🔵  Continuar con Google</Text>
          </TouchableOpacity>

          <Text style={styles.registerText}>
            ¿No tienes cuenta?{' '}
            <Text style={styles.registerLink}
              onPress={() => navigation.navigate('Register')}>
              Crear cuenta
            </Text>
          </Text>

          {/* Demo hint */}
          <View style={styles.hint}>
            <Text style={styles.hintText}>
              Demo: "doctor@" → médico • "admin@" → admin
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 40, gap: 20 },
  header: { paddingTop: 16, gap: 8 },
  logoBox: {
    width: 52, height: 52, borderRadius: 16,
    backgroundColor: theme.colors.primary,
    alignItems: 'center', justifyContent: 'center',
    ...theme.shadow.primary,
  },
  title: { fontSize: 26, fontWeight: '900', color: theme.colors.primaryDeep, marginTop: 8 },
  subtitle: { fontSize: 13, color: theme.colors.mutedFg },
  card: {
    backgroundColor: '#fff', borderRadius: 24, padding: 20, gap: 16,
    ...theme.shadow.card,
  },
  forgot: { fontSize: 12, fontWeight: '700', color: theme.colors.primary },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dividerLine: { flex: 1, height: 1, backgroundColor: theme.colors.border },
  dividerText: { fontSize: 12, color: theme.colors.mutedFg },
  googleBtn: {
    backgroundColor: '#fff', borderRadius: theme.radius.lg,
    paddingVertical: 14, alignItems: 'center',
    borderWidth: 1.5, borderColor: theme.colors.border,
  },
  googleText: { fontSize: 14, fontWeight: '600', color: theme.colors.foreground },
  registerText: { textAlign: 'center', fontSize: 13, color: theme.colors.mutedFg },
  registerLink: { fontWeight: '700', color: theme.colors.primary },
  hint: {
    backgroundColor: theme.colors.secondary,
    borderRadius: theme.radius.md, padding: 12,
  },
  hintText: { fontSize: 11, textAlign: 'center', color: theme.colors.primaryDeep, fontWeight: '600' },
});