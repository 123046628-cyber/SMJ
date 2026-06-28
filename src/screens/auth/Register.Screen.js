import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import StatusBarCustom from '../../components/common/StatusBarCustom';

export default function RegisterScreen({ navigation }) {
  const [form, setForm] = useState({
    name: '',
    lastName: '',
    gender: '',
    dob: '',
    phone: '',
    email: '',
    password: '',
  });

  const setField = (key, value) => setForm({ ...form, [key]: value });

  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={20} color={ROSE} />
        </TouchableOpacity>
        <View>
          <Text style={styles.title}>Crear cuenta</Text>
          <Text style={styles.subtitle}>Completa tu información</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.row}>
            <Input
              label="Nombre"
              placeholder="Ana"
              value={form.name}
              onChangeText={(v) => setField('name', v)}
              style={styles.halfInput}
            />
            <Input
              label="Apellido"
              placeholder="García"
              value={form.lastName}
              onChangeText={(v) => setField('lastName', v)}
              style={styles.halfInput}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Género biológico</Text>
            <View style={styles.selectWrapper}>
              <TextInput
                style={styles.selectInput}
                value={form.gender}
                onChangeText={(v) => setField('gender', v)}
                placeholder="Seleccionar"
                placeholderTextColor={GRAY}
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Fecha de nacimiento</Text>
            <TextInput
              style={styles.dateInput}
              value={form.dob}
              onChangeText={(v) => setField('dob', v)}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={GRAY}
            />
          </View>

          <Input
            label="Teléfono"
            placeholder="+52 55 1234 5678"
            value={form.phone}
            onChangeText={(v) => setField('phone', v)}
          />
          <Input
            label="Correo electrónico"
            placeholder="correo@ejemplo.com"
            value={form.email}
            onChangeText={(v) => setField('email', v)}
          />
          <Input
            label="Contraseña"
            placeholder="Mínimo 8 caracteres"
            value={form.password}
            onChangeText={(v) => setField('password', v)}
            secureTextEntry
          />

          <View style={styles.buttonContainer}>
            <Button title="Registrarme" onPress={() => navigation.navigate('Login')} />
          </View>

          <Text style={styles.terms}>
            Al registrarte aceptas nuestros{' '}
            <Text style={styles.termsHighlight}>Términos de uso</Text>
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PINK_BG,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: ROSE,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: PRIMARY_DARK,
  },
  subtitle: {
    fontSize: 12,
    color: GRAY,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    shadowColor: ROSE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  field: {
    marginBottom: 8,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: PRIMARY_DARK,
    marginBottom: 4,
  },
  selectWrapper: {
    backgroundColor: '#FFF0F4',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(216,27,96,0.15)',
    paddingHorizontal: 12,
  },
  selectInput: {
    paddingVertical: 14,
    fontSize: 14,
    color: '#1A1023',
  },
  dateInput: {
    backgroundColor: '#FFF0F4',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(216,27,96,0.15)',
    paddingVertical: 14,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#1A1023',
  },
  buttonContainer: {
    marginTop: 8,
  },
  terms: {
    textAlign: 'center',
    fontSize: 12,
    color: GRAY,
  },
  termsHighlight: {
    fontWeight: '600',
    color: ROSE,
  },
});