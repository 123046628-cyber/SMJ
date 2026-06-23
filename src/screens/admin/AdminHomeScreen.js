import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../theme';

const stats = [
  { icon: 'users', label: 'Pacientes', value: '1,284', change: '+12%', color: '#E3F2FD', accent: '#1565C0' },
  { icon: 'activity', label: 'Médicos', value: '48', change: '+3', color: '#E8F5E9', accent: '#2E7D32' },
  { icon: 'calendar', label: 'Citas hoy', value: '67', change: '+8%', color: '#FCE4EC', accent: theme.colors.primary },
  { icon: 'file-text', label: 'Artículos', value: '213', change: '+5', color: '#FFF9C4', accent: '#F57F17' },
];

const activity = [
  { text: 'Nueva solicitud de verificación: Dr. Pedro Lima', time: 'Hace 5 min', icon: 'user-check' },
  { text: 'Cita #2891 completada — Dra. Rodríguez', time: 'Hace 20 min', icon: 'check-circle' },
  { text: 'Usuario suspendido temporalmente', time: 'Hace 1h', icon: 'shield' },
  { text: 'Artículo publicado: Semana 34 de embarazo', time: 'Hace 2h', icon: 'file-text' },
];

export default function AdminHomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      {/* Header with gradient */}
      <LinearGradient colors={[theme.colors.primary, theme.colors.primaryDeep]}
        style={styles.headerGrad}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Panel Admin</Text>
            <Text style={styles.headerSub}>Resumen del sistema</Text>
          </View>
          <View style={styles.shieldBadge}>
            <Feather name="shield" size={22} color="#fff" />
          </View>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        {/* Stats grid */}
        <View style={styles.grid}>
          {stats.map((s, i) => (
            <View key={i} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: s.color }]}>
                <Feather name={s.icon as any} size={20} color={s.accent} />
              </View>
              <Text style={[styles.statValue, { color: s.accent }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
              <Text style={[styles.statChange, { color: s.accent }]}>{s.change} este mes</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Actividad reciente</Text>
        <View style={styles.activityList}>
          {activity.map((a, i) => (
            <View key={i} style={[styles.activityRow,
              i < activity.length - 1 && styles.activityBorder]}>
              <View style={styles.activityIcon}>
                <Feather name={a.icon as any} size={14} color={theme.colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.activityText}>{a.text}</Text>
                <Text style={styles.activityTime}>{a.time}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  headerGrad: { paddingTop: 16, paddingBottom: 24, paddingHorizontal: 20 },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: '900', color: '#fff' },
  headerSub: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  shieldBadge: {
    width: 44, height: 44, borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  content: { padding: 20, gap: 16, paddingBottom: 40 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  statCard: {
    width: '47%', backgroundColor: '#fff', borderRadius: 18, padding: 14, gap: 4,
    ...theme.shadow.card,
  },
  statIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  statValue: { fontSize: 22, fontWeight: '900' },
  statLabel: { fontSize: 11, color: theme.colors.mutedFg },
  statChange: { fontSize: 11, fontWeight: '700', marginTop: 2 },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: theme.colors.foreground },
  activityList: { backgroundColor: '#fff', borderRadius: 18, overflow: 'hidden', ...theme.shadow.card },
  activityRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  activityBorder: { borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  activityIcon: {
    width: 32, height: 32, borderRadius: 10,
    backgroundColor: theme.colors.inputBg, alignItems: 'center', justifyContent: 'center',
  },
  activityText: { fontSize: 12, fontWeight: '600', color: theme.colors.foreground, lineHeight: 16 },
  activityTime: { fontSize: 10, color: theme.colors.mutedFg, marginTop: 2 },
});