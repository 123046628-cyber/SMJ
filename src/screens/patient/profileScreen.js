import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../../theme';
import Avatar from '../../components/Avatar';

const settings = [
  { icon: 'user', label: 'Datos personales', sub: 'Editar información' },
  { icon: 'bell', label: 'Notificaciones', sub: 'Gestionar alertas' },
  { icon: 'lock', label: 'Privacidad', sub: 'Seguridad de cuenta' },
  { icon: 'help-circle', label: 'Ayuda', sub: 'Soporte y FAQ' },
];

export default function ProfileScreen() {
  const navigation = useNavigation<any>();
  const [darkMode, setDarkMode] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        <Text style={styles.title}>Mi perfil</Text>

        {/* Avatar card */}
        <View style={styles.avatarCard}>
          <View style={{ position: 'relative' }}>
            <Avatar name="Ana García" size={80} />
            <TouchableOpacity style={styles.camBtn}>
              <Feather name="camera" size={12} color="#fff" />
            </TouchableOpacity>
          </View>
          <View style={{ alignItems: 'center', gap: 4 }}>
            <Text style={styles.userName}>Ana García López</Text>
            <Text style={styles.userRole}>Paciente • Semana 24</Text>
          </View>
        </View>

        {/* Settings list */}
        <View style={styles.settingsCard}>
          {settings.map((s, i) => (
            <TouchableOpacity key={i} style={[styles.settingRow,
              i < settings.length - 1 && styles.settingBorder]}>
              <View style={styles.settingIcon}>
                <Feather name={s.icon as any} size={18} color={theme.colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.settingLabel}>{s.label}</Text>
                <Text style={styles.settingSub}>{s.sub}</Text>
              </View>
              <Feather name="chevron-right" size={16} color="#C4A8B4" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Toggles */}
        <View style={styles.settingsCard}>
          <View style={styles.toggleRow}>
            <View style={styles.settingIcon}>
              <Feather name="moon" size={18} color={theme.colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.settingLabel}>Modo oscuro</Text>
              <Text style={styles.settingSub}>Cambiar apariencia</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#E0E0E0', true: theme.colors.accent }}
              thumbColor={darkMode ? theme.colors.primary : '#fff'}
            />
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn}
          onPress={() => navigation.replace('Login')}>
          <View style={styles.logoutIcon}>
            <Feather name="log-out" size={18} color={theme.colors.primary} />
          </View>
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  content: { paddingHorizontal: 20, paddingBottom: 40, gap: 16 },
  title: { fontSize: 24, fontWeight: '900', color: theme.colors.primaryDeep, paddingTop: 8 },
  avatarCard: {
    backgroundColor: '#fff', borderRadius: 24, padding: 24,
    alignItems: 'center', gap: 12, ...theme.shadow.card,
  },
  camBtn: {
    position: 'absolute', bottom: 0, right: 0,
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: theme.colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  userName: { fontSize: 18, fontWeight: '800', color: theme.colors.foreground },
  userRole: { fontSize: 12, color: theme.colors.mutedFg },
  settingsCard: {
    backgroundColor: '#fff', borderRadius: 20, overflow: 'hidden',
    ...theme.shadow.card,
  },
  settingRow: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingHorizontal: 16, paddingVertical: 14,
  },
  settingBorder: { borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  settingIcon: {
    width: 38, height: 38, borderRadius: 12,
    backgroundColor: theme.colors.inputBg,
    alignItems: 'center', justifyContent: 'center',
  },
  settingLabel: { fontSize: 14, fontWeight: '600', color: theme.colors.foreground },
  settingSub: { fontSize: 11, color: theme.colors.mutedFg, marginTop: 1 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14 },
  logoutBtn: {
    backgroundColor: '#fff', borderRadius: 20, padding: 16,
    flexDirection: 'row', alignItems: 'center', gap: 14,
    ...theme.shadow.card,
  },
  logoutIcon: {
    width: 38, height: 38, borderRadius: 12,
    backgroundColor: '#FCE4EC', alignItems: 'center', justifyContent: 'center',
  },
  logoutText: { fontSize: 14, fontWeight: '800', color: theme.colors.primary },
});