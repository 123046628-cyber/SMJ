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

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const [form, setForm] = useState({
    name: '', lastName: '', gender: '', dob: '',
    phone: '', email: '', password: '',
  });
  const set = (k: keyof typeof form) => (v: string) =>
    setForm(f => ({ ...f, [k]: v }));

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

        {/* Sticky header */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Feather name="chevron-left" size={22} color={theme.colors.primary} />
          </TouchableOpacity>
          <View>
            <Text style={styles.title}>Crear cuenta</Text>
            <Text style={styles.subtitle}>Completa tu información</Text>
          </View>
        </View>

        <ScrollView style={styles.scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <InputField label="Nombre" placeholder="Ana"
                  value={form.name} onChangeText={set('name')} />
              </View>
              <View style={{ flex: 1 }}>
                <InputField label="Apellido" placeholder="García"
                  value={form.lastName} onChangeText={set('lastName')} />
              </View>
            </View>

            {/* Gender picker — simplified as TouchableOpacity segments */}
            <View style={{ gap: 6 }}>
              <Text style={styles.fieldLabel}>Género biológico</Text>
              <View style={styles.genderRow}>
                {['Femenino', 'Masculino', 'Otro'].map(g => (
                  <TouchableOpacity key={g}
                    onPress={() => set('gender')(g)}
                    style={[styles.genderBtn,
                      form.gender === g && styles.genderBtnActive]}>
                    <Text style={[styles.genderText,
                      form.gender === g && styles.genderTextActive]}>
                      {g}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <InputField label="Fecha de nacimiento (DD/MM/AAAA)"
              placeholder="15/04/1998"
              value={form.dob} onChangeText={set('dob')} />
            <InputField label="Teléfono" placeholder="+52 55 1234 5678"
              value={form.phone} onChangeText={set('phone')}
              keyboardType="phone-pad" icon="phone" />
            <InputField label="Correo electrónico" placeholder="correo@ejemplo.com"
              value={form.email} onChangeText={set('email')}
              keyboardType="email-address" icon="mail" />
            <InputField label="Contraseña" placeholder="Mínimo 8 caracteres"
              value={form.password} onChangeText={set('password')}
              secureTextEntry />
          </View>

          <PrimaryButton label="Registrarme"
            onPress={() => navigation.navigate('Login')} />

          <Text style={styles.terms}>
            Al registrarte aceptas nuestros{' '}
            <Text style={{ color: theme.colors.primary, fontWeight: '700' }}>
              Términos de uso
            </Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  topBar: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 20, paddingVertical: 12,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 14,
    backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center',
    ...theme.shadow.card,
  },
  title: { fontSize: 20, fontWeight: '900', color: theme.colors.primaryDeep },
  subtitle: { fontSize: 12, color: theme.colors.mutedFg },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 40, gap: 16 },
  card: {
    backgroundColor: '#fff', borderRadius: 24, padding: 20, gap: 16,
    ...theme.shadow.card,
  },
  row: { flexDirection: 'row', gap: 12 },
  fieldLabel: { fontSize: 12, fontWeight: '700', color: theme.colors.primaryDeep },
  genderRow: { flexDirection: 'row', gap: 8 },
  genderBtn: {
    flex: 1, paddingVertical: 12, borderRadius: theme.radius.md,
    backgroundColor: theme.colors.inputBg,
    borderWidth: 1.5, borderColor: theme.colors.border,
    alignItems: 'center',
  },
  genderBtnActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  genderText: { fontSize: 12, fontWeight: '600', color: theme.colors.mutedFg },
  genderTextActive: { color: '#fff' },
  terms: { textAlign: 'center', fontSize: 12, color: theme.colors.mutedFg },
});