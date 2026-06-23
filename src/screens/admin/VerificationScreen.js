import React, { useState, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  Animated, PanResponder, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { theme } from '../../theme';
import Avatar from '../../components/Avatar';
import Badge from '../../components/Badge';

const { width: SCREEN_W } = Dimensions.get('window');

const pendingDoctors = [
  { name: 'Dr. Pedro Lima Castro', specialty: 'Ginecología', university: 'UNAM · 2018', cedula: '8847291' },
  { name: 'Dra. Camila Flores', specialty: 'Neonatología', university: 'IPN · 2020', cedula: '9912034' },
  { name: 'Dr. Roberto Sánchez', specialty: 'Medicina Fetal', university: 'UAG · 2016', cedula: '7723801' },
];

export default function VerificationScreen() {
  const [doctors, setDoctors] = useState(pendingDoctors);

  const handle = (idx: number, approve: boolean) => {
    setDoctors(d => d.filter((_, i) => i !== idx));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Verificación</Text>
        <Text style={styles.sub}>{doctors.length} solicitudes pendientes</Text>
      </View>

      <View style={{ flex: 1, paddingHorizontal: 20, gap: 16, paddingTop: 8 }}>
        {doctors.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Feather name="check-circle" size={32} color="#4CAF50" />
            </View>
            <Text style={styles.emptyText}>Todas las solicitudes procesadas</Text>
          </View>
        ) : doctors.map((d, i) => (
          <View key={d.cedula} style={styles.card}>
            {/* Swipe hint */}
            <View style={styles.swipeHint}>
              <Text style={styles.swipeHintText}>← Rechazar  •  Aprobar →</Text>
            </View>
            <View style={styles.docRow}>
              <Avatar name={d.name} size={52} />
              <View style={{ flex: 1 }}>
                <Text style={styles.docName}>{d.name}</Text>
                <Text style={styles.docSpec}>{d.specialty}</Text>
                <Text style={styles.docUni}>{d.university}</Text>
              </View>
              <Badge label="Pendiente" color="orange" />
            </View>
            <View style={styles.cedulaBox}>
              <Text style={styles.cedulaLabel}>Cédula profesional</Text>
              <Text style={styles.cedulaValue}>{d.cedula}</Text>
            </View>
            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.rejectBtn} onPress={() => handle(i, false)}>
                <Feather name="user-x" size={16} color={theme.colors.primary} />
                <Text style={styles.rejectText}>Rechazar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.approveBtn} onPress={() => handle(i, true)}>
                <Feather name="user-check" size={16} color="#fff" />
                <Text style={styles.approveText}>Aprobar</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingHorizontal: 20, paddingTop: 8, marginBottom: 4 },
  title: { fontSize: 24, fontWeight: '900', color: theme.colors.primaryDeep },
  sub: { fontSize: 12, color: theme.colors.mutedFg },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  emptyIcon: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: '#E8F5E9', alignItems: 'center', justifyContent: 'center',
  },
  emptyText: { fontSize: 14, color: theme.colors.mutedFg, fontWeight: '600' },
  card: {
    backgroundColor: '#fff', borderRadius: 20, padding: 18, gap: 14,
    ...theme.shadow.card,
  },
  swipeHint: { alignItems: 'center' },
  swipeHintText: { fontSize: 10, color: theme.colors.mutedFg, fontStyle: 'italic' },
  docRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  docName: { fontSize: 15, fontWeight: '800', color: theme.colors.foreground },
  docSpec: { fontSize: 12, color: theme.colors.mutedFg, marginTop: 1 },
  docUni: { fontSize: 11, color: theme.colors.mutedFg },
  cedulaBox: {
    backgroundColor: theme.colors.inputBg, borderRadius: 14, padding: 12,
  },
  cedulaLabel: { fontSize: 11, color: theme.colors.mutedFg },
  cedulaValue: { fontSize: 15, fontWeight: '800', color: theme.colors.foreground, marginTop: 2 },
  actionRow: { flexDirection: 'row', gap: 12 },
  rejectBtn: {
    flex: 1, backgroundColor: '#FCE4EC', borderRadius: 14, paddingVertical: 14,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
  },
  rejectText: { color: theme.colors.primary, fontWeight: '700', fontSize: 14 },
  approveBtn: {
    flex: 1, backgroundColor: '#4CAF50', borderRadius: 14, paddingVertical: 14,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
  },
  approveText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});