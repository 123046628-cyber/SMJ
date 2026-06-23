import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, ScrollView,
  TextInput, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { theme } from '../../theme';
import Avatar from '../../components/Avatar';
import Badge from '../../components/Badge';
import BottomSheet from '../../components/BottomSheet';
import PrimaryButton from '../../components/PrimaryButton';

const appointments = [
  { patient: 'Ana García López', age: 28, week: 24, date: '23 jun', time: '10:00 AM', status: 'pending' },
  { patient: 'María Torres Ruiz', age: 32, week: 36, date: '23 jun', time: '11:30 AM', status: 'confirmed' },
  { patient: 'Sofía Mendoza', age: 25, week: 18, date: '24 jun', time: '9:00 AM', status: 'pending' },
];

export default function DoctorHomeScreen() {
  const [tab, setTab] = useState<'pending' | 'confirmed'>('pending');
  const [detail, setDetail] = useState<number | null>(null);
  const [showCancel, setShowCancel] = useState(false);
  const [reason, setReason] = useState('');

  const filtered = appointments.filter(a => a.status === tab);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Mis Citas</Text>
          <Text style={styles.sub}>Dr. Carlos Méndez</Text>
        </View>
        <TouchableOpacity style={styles.bellBtn}>
          <Feather name="bell" size={20} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { label: 'Hoy', value: '4', color: theme.colors.primary },
          { label: 'Esta semana', value: '12', color: '#4CAF50' },
          { label: 'Pendientes', value: '3', color: '#FF9800' },
        ].map((s, i) => (
          <View key={i} style={styles.statCard}>
            <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <View style={styles.tabs}>
          {(['pending', 'confirmed'] as const).map(t => (
            <TouchableOpacity key={t} onPress={() => setTab(t)}
              style={[styles.tabBtn, tab === t && styles.tabBtnActive]}>
              <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
                {t === 'pending' ? 'Pendientes' : 'Confirmadas'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <TouchableOpacity style={[styles.card, {
            borderLeftColor: item.status === 'confirmed' ? '#4CAF50' : theme.colors.accent,
          }]} onPress={() => setDetail(appointments.indexOf(item))}>
            <View style={styles.cardRow}>
              <Avatar name={item.patient} size={44} />
              <View style={{ flex: 1 }}>
                <View style={styles.cardHeader}>
                  <Text style={styles.patientName}>{item.patient}</Text>
                  <Badge
                    label={item.status === 'confirmed' ? 'Confirmada' : 'Pendiente'}
                    color={item.status === 'confirmed' ? 'green' : 'rose'}
                  />
                </View>
                <Text style={styles.patientMeta}>Semana {item.week} • {item.age} años</Text>
                <View style={styles.metaRow}>
                  <View style={styles.metaItem}>
                    <Feather name="calendar" size={11} color={theme.colors.accent} />
                    <Text style={styles.metaText}>{item.date}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Feather name="clock" size={11} color={theme.colors.accent} />
                    <Text style={styles.metaText}>{item.time}</Text>
                  </View>
                </View>
              </View>
              <Feather name="chevron-right" size={16} color="#C4A8B4" />
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Detail bottom sheet */}
      <BottomSheet visible={detail !== null} onClose={() => setDetail(null)}>
        {detail !== null && (
          <View style={{ gap: 16, paddingBottom: 8 }}>
            <View style={styles.sheetPatientRow}>
              <Avatar name={appointments[detail].patient} size={52} />
              <View>
                <Text style={styles.sheetName}>{appointments[detail].patient}</Text>
                <Text style={styles.sheetMeta}>
                  {appointments[detail].age} años • Semana {appointments[detail].week}
                </Text>
              </View>
            </View>
            <View style={styles.infoGrid}>
              {[
                { label: 'Fecha', value: appointments[detail].date },
                { label: 'Hora', value: appointments[detail].time },
                { label: 'Tipo', value: 'Consulta prenatal' },
                { label: 'Estado', value: appointments[detail].status === 'pending' ? 'Pendiente' : 'Confirmada' },
              ].map((item, i) => (
                <View key={i} style={styles.infoItem}>
                  <Text style={styles.infoLabel}>{item.label}</Text>
                  <Text style={styles.infoValue}>{item.value}</Text>
                </View>
              ))}
            </View>
            {appointments[detail].status === 'pending' && (
              <View style={styles.actionRow}>
                <TouchableOpacity style={styles.rejectBtn}>
                  <Feather name="x" size={16} color={theme.colors.primary} />
                  <Text style={styles.rejectText}>Rechazar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.acceptBtn}>
                  <Feather name="check" size={16} color="#fff" />
                  <Text style={styles.acceptText}>Aceptar</Text>
                </TouchableOpacity>
              </View>
            )}
            <TouchableOpacity style={styles.cancelLink} onPress={() => setShowCancel(true)}>
              <Text style={styles.cancelLinkText}>Cancelar esta cita</Text>
            </TouchableOpacity>
          </View>
        )}
      </BottomSheet>

      {/* Cancel reason bottom sheet */}
      <BottomSheet visible={showCancel} onClose={() => setShowCancel(false)}>
        <View style={{ gap: 16, paddingBottom: 8 }}>
          <Text style={styles.cancelTitle}>Cancelar cita</Text>
          <Text style={styles.fieldLabel}>Motivo de cancelación *</Text>
          <TextInput
            style={styles.reasonInput}
            value={reason}
            onChangeText={setReason}
            placeholder="Describe el motivo..."
            placeholderTextColor={theme.colors.mutedFg}
            multiline
            numberOfLines={4}
          />
          <PrimaryButton label="Confirmar cancelación" onPress={() => { setShowCancel(false); setDetail(null); }} />
        </View>
      </BottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 8,
  },
  title: { fontSize: 24, fontWeight: '900', color: theme.colors.primaryDeep },
  sub: { fontSize: 12, color: theme.colors.mutedFg },
  bellBtn: {
    width: 44, height: 44, backgroundColor: '#fff', borderRadius: 14,
    alignItems: 'center', justifyContent: 'center', ...theme.shadow.card,
  },
  statsRow: { flexDirection: 'row', paddingHorizontal: 20, gap: 12, marginVertical: 16 },
  statCard: {
    flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 12,
    alignItems: 'center', ...theme.shadow.card,
  },
  statValue: { fontSize: 22, fontWeight: '900' },
  statLabel: { fontSize: 10, color: theme.colors.mutedFg, marginTop: 2 },
  tabContainer: { paddingHorizontal: 20, marginBottom: 12 },
  tabs: {
    backgroundColor: '#fff', borderRadius: theme.radius.lg,
    padding: 4, flexDirection: 'row', ...theme.shadow.card,
  },
  tabBtn: { flex: 1, paddingVertical: 10, borderRadius: theme.radius.md, alignItems: 'center' },
  tabBtnActive: { backgroundColor: theme.colors.primary },
  tabText: { fontSize: 13, fontWeight: '700', color: theme.colors.mutedFg },
  tabTextActive: { color: '#fff' },
  list: { paddingHorizontal: 20, gap: 12, paddingBottom: 40 },
  card: {
    backgroundColor: '#fff', borderRadius: 18, padding: 16,
    borderLeftWidth: 4, ...theme.shadow.card,
  },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  patientName: { fontSize: 14, fontWeight: '700', color: theme.colors.foreground, flex: 1 },
  patientMeta: { fontSize: 11, color: theme.colors.mutedFg, marginTop: 2 },
  metaRow: { flexDirection: 'row', gap: 12, marginTop: 4 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 11, color: theme.colors.mutedFg },
  sheetPatientRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  sheetName: { fontSize: 17, fontWeight: '800', color: theme.colors.foreground },
  sheetMeta: { fontSize: 12, color: theme.colors.mutedFg, marginTop: 2 },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  infoItem: {
    width: '47%', backgroundColor: theme.colors.inputBg,
    borderRadius: 14, padding: 12,
  },
  infoLabel: { fontSize: 11, color: theme.colors.mutedFg },
  infoValue: { fontSize: 13, fontWeight: '700', color: theme.colors.foreground, marginTop: 2 },
  actionRow: { flexDirection: 'row', gap: 12 },
  rejectBtn: {
    flex: 1, backgroundColor: '#FCE4EC', borderRadius: 16, paddingVertical: 14,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
  },
  rejectText: { color: theme.colors.primary, fontWeight: '700', fontSize: 14 },
  acceptBtn: {
    flex: 1, backgroundColor: '#4CAF50', borderRadius: 16, paddingVertical: 14,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
  },
  acceptText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  cancelLink: { alignItems: 'center', paddingVertical: 4 },
  cancelLinkText: { color: theme.colors.mutedFg, fontSize: 13, fontWeight: '600' },
  cancelTitle: { fontSize: 18, fontWeight: '800', color: theme.colors.foreground },
  fieldLabel: { fontSize: 12, fontWeight: '700', color: theme.colors.primaryDeep },
  reasonInput: {
    backgroundColor: theme.colors.inputBg, borderRadius: theme.radius.md,
    borderWidth: 1.5, borderColor: theme.colors.border,
    padding: 14, fontSize: 14, color: theme.colors.foreground,
    textAlignVertical: 'top', minHeight: 100,
  },
});