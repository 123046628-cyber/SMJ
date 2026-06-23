import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { theme } from '../../theme';
import Badge from '../../components/Badge';
import PrimaryButton from '../../components/PrimaryButton';

const appointments = [
  { doctor: 'Dra. María Rodríguez', specialty: 'Ginecología', date: '28 jun 2026', time: '10:00 AM', status: 'approved' },
  { doctor: 'Dr. Carlos Méndez', specialty: 'Medicina Fetal', date: '5 jul 2026', time: '3:30 PM', status: 'proposed', proposed: '7 jul 2026, 11:00 AM' },
  { doctor: 'Dra. Laura Vega', specialty: 'Neonatología', date: '15 jul 2026', time: '9:00 AM', status: 'pending' },
];

const doctors = ['Dra. María Rodríguez', 'Dr. Carlos Méndez', 'Dra. Laura Vega', 'Dr. Andrés Torres'];
const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '3:00 PM', '4:00 PM', '5:00 PM'];

export default function AppointmentsScreen() {
  const [tab, setTab] = useState<'request' | 'mine'>('mine');
  const [selTime, setSelTime] = useState('');

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Citas</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <View style={styles.tabs}>
          {(['request', 'mine'] as const).map(t => (
            <TouchableOpacity key={t} onPress={() => setTab(t)}
              style={[styles.tab, tab === t && styles.tabActive]}>
              <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
                {t === 'request' ? 'Solicitar cita' : 'Mis citas'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        {tab === 'request' ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Nueva cita</Text>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Especialista</Text>
              <View style={styles.pickerWrap}>
                <Text style={styles.pickerText}>Seleccionar médico</Text>
                <Feather name="chevron-down" size={16} color={theme.colors.mutedFg} />
              </View>
            </View>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Fecha</Text>
              <View style={styles.pickerWrap}>
                <Text style={styles.pickerText}>DD/MM/AAAA</Text>
                <Feather name="calendar" size={16} color={theme.colors.mutedFg} />
              </View>
            </View>
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Horario disponible</Text>
              <View style={styles.slotsGrid}>
                {timeSlots.map(t => (
                  <TouchableOpacity key={t} onPress={() => setSelTime(t)}
                    style={[styles.slot, selTime === t && styles.slotActive]}>
                    <Text style={[styles.slotText, selTime === t && styles.slotTextActive]}>{t}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <PrimaryButton label="Solicitar cita" />
          </View>
        ) : (
          <View style={{ gap: 12 }}>
            {appointments.map((a, i) => (
              <View key={i} style={[styles.apptCard, {
                borderLeftColor: a.status === 'approved' ? '#4CAF50' : a.status === 'proposed' ? '#FF9800' : theme.colors.accent,
              }]}>
                <View style={styles.apptHeader}>
                  <View>
                    <Text style={styles.apptDoctor}>{a.doctor}</Text>
                    <Text style={styles.apptSpec}>{a.specialty}</Text>
                  </View>
                  <Badge
                    label={a.status === 'approved' ? 'Aprobada' : a.status === 'proposed' ? 'Nueva fecha' : 'Pendiente'}
                    color={a.status === 'approved' ? 'green' : a.status === 'proposed' ? 'orange' : 'rose'}
                  />
                </View>
                <View style={styles.apptMeta}>
                  <View style={styles.metaItem}>
                    <Feather name="calendar" size={12} color={theme.colors.accent} />
                    <Text style={styles.metaText}>{a.date}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Feather name="clock" size={12} color={theme.colors.accent} />
                    <Text style={styles.metaText}>{a.time}</Text>
                  </View>
                </View>
                {a.status === 'approved' && (
                  <TouchableOpacity style={styles.meetBtn}>
                    <Feather name="video" size={14} color="#fff" />
                    <Text style={styles.meetText}>Unirse a Google Meet</Text>
                  </TouchableOpacity>
                )}
                {a.status === 'proposed' && a.proposed && (
                  <View style={styles.proposalBox}>
                    <Text style={styles.proposalText}>Nueva propuesta: {a.proposed}</Text>
                    <View style={styles.proposalActions}>
                      <TouchableOpacity style={styles.acceptBtn}>
                        <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>Aceptar</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.rejectBtn}>
                        <Text style={{ color: theme.colors.primary, fontSize: 12, fontWeight: '700' }}>Rechazar</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingHorizontal: 20, paddingTop: 8 },
  title: { fontSize: 24, fontWeight: '900', color: theme.colors.primaryDeep },
  tabContainer: { paddingHorizontal: 20, marginVertical: 16 },
  tabs: {
    backgroundColor: '#fff', borderRadius: theme.radius.lg,
    padding: 4, flexDirection: 'row', ...theme.shadow.card,
  },
  tab: { flex: 1, paddingVertical: 10, borderRadius: theme.radius.md, alignItems: 'center' },
  tabActive: { backgroundColor: theme.colors.primary },
  tabText: { fontSize: 13, fontWeight: '700', color: theme.colors.mutedFg },
  tabTextActive: { color: '#fff' },
  content: { paddingHorizontal: 20, paddingBottom: 40 },
  card: {
    backgroundColor: '#fff', borderRadius: 20, padding: 20, gap: 16,
    ...theme.shadow.card,
  },
  cardTitle: { fontSize: 15, fontWeight: '800', color: theme.colors.foreground },
  fieldGroup: { gap: 6 },
  fieldLabel: { fontSize: 12, fontWeight: '700', color: theme.colors.primaryDeep },
  pickerWrap: {
    backgroundColor: theme.colors.inputBg, borderRadius: theme.radius.md,
    borderWidth: 1.5, borderColor: theme.colors.border,
    paddingHorizontal: 16, paddingVertical: 14,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  pickerText: { fontSize: 14, color: theme.colors.mutedFg },
  slotsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slot: {
    paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12,
    backgroundColor: theme.colors.inputBg,
  },
  slotActive: { backgroundColor: theme.colors.primary },
  slotText: { fontSize: 12, fontWeight: '700', color: theme.colors.primaryDeep },
  slotTextActive: { color: '#fff' },
  apptCard: {
    backgroundColor: '#fff', borderRadius: 18, padding: 16, gap: 10,
    borderLeftWidth: 4, ...theme.shadow.card,
  },
  apptHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  apptDoctor: { fontSize: 14, fontWeight: '700', color: theme.colors.foreground },
  apptSpec: { fontSize: 12, color: theme.colors.mutedFg, marginTop: 2 },
  apptMeta: { flexDirection: 'row', gap: 16 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 12, color: theme.colors.foreground },
  meetBtn: {
    backgroundColor: '#1E88E5', borderRadius: 12, paddingVertical: 10,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
  },
  meetText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  proposalBox: { backgroundColor: '#FFF3E0', borderRadius: 12, padding: 12, gap: 8 },
  proposalText: { fontSize: 12, fontWeight: '600', color: '#E65100' },
  proposalActions: { flexDirection: 'row', gap: 8 },
  acceptBtn: {
    flex: 1, backgroundColor: '#4CAF50', borderRadius: 10,
    paddingVertical: 8, alignItems: 'center',
  },
  rejectBtn: {
    flex: 1, backgroundColor: '#FCE4EC', borderRadius: 10,
    paddingVertical: 8, alignItems: 'center',
  },
});
src/screens/patient/ArticlesScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, FlatList, ScrollView,
  TouchableOpacity, Image, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { theme } from '../../theme';
import Avatar from '../../components/Avatar';
import Badge from '../../components/Badge';

const articles = [
  { title: 'Cambios normales durante el primer trimestre', tag: 'Embarazo', time: '6 min',
    img: 'https://images.unsplash.com/photo-1493894473891-10fc592cedb9?w=390&h=200&fit=crop&auto=format' },
  { title: 'Guía completa de lactancia materna', tag: 'Lactancia', time: '10 min',
    img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=390&h=200&fit=crop&auto=format' },
  { title: 'Señales de alarma que debes conocer', tag: 'Salud', time: '7 min',
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=390&h=200&fit=crop&auto=format' },
  { title: 'Preparación para el parto natural', tag: 'Parto', time: '12 min',
    img: 'https://images.unsplash.com/photo-1530026405726-e58bdb89cd08?w=390&h=200&fit=crop&auto=format' },
];

function ArticleDetail({ article, onBack }: { article: typeof articles[0]; onBack: () => void }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={styles.detailTopBar}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Feather name="chevron-left" size={22} color={theme.colors.primary} />
        </TouchableOpacity>
        <Badge label={article.tag} color="rose" />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: article.img }} style={styles.detailHero} />
        <View style={styles.detailContent}>
          <Text style={styles.detailTitle}>{article.title}</Text>
          <View style={styles.authorRow}>
            <Avatar name="Dra. M. Rodríguez" size={36} />
            <View>
              <Text style={styles.authorName}>Dra. María Rodríguez</Text>
              <Text style={styles.authorMeta}>{article.time} de lectura • 23 jun 2026</Text>
            </View>
          </View>
          <Text style={styles.body}>
            Durante el embarazo, el cuerpo atraviesa una serie de cambios fisiológicos importantes que son completamente normales. Es esencial conocerlos para distinguirlos de situaciones que requieren atención médica inmediata.{'\n\n'}
            Los náuseas matutinas, la fatiga y los cambios en los senos son los primeros signos que la mayoría de las mujeres experimentan. Estos síntomas suelen mejorar hacia el segundo trimestre cuando los niveles hormonales se estabilizan.{'\n\n'}
            Es importante mantener una comunicación abierta con tu médico y asistir a todas las citas prenatales programadas. La detección temprana de cualquier complicación puede marcar una diferencia significativa.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function ArticlesScreen() {
  const [reading, setReading] = useState<number | null>(null);

  if (reading !== null) {
    return <ArticleDetail article={articles[reading]} onBack={() => setReading(null)} />;
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Artículos</Text>
        <Text style={styles.subtitle}>Información médica confiable</Text>
      </View>
      <FlatList
        data={articles}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <TouchableOpacity style={styles.card} activeOpacity={0.85}
            onPress={() => setReading(index)}>
            <Image source={{ uri: item.img }} style={styles.cardImg} />
            <View style={styles.cardBody}>
              <View style={styles.cardMeta}>
                <Badge label={item.tag} color="rose" />
                <Text style={styles.readTime}>{item.time}</Text>
              </View>
              <Text style={styles.cardTitle}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingHorizontal: 20, paddingTop: 8, gap: 2, marginBottom: 8 },
  title: { fontSize: 24, fontWeight: '900', color: theme.colors.primaryDeep },
  subtitle: { fontSize: 12, color: theme.colors.mutedFg },
  list: { paddingHorizontal: 20, gap: 16, paddingBottom: 40 },
  card: {
    backgroundColor: '#fff', borderRadius: 20, overflow: 'hidden',
    ...theme.shadow.card,
  },
  cardImg: { width: '100%', height: 160 },
  cardBody: { padding: 16, gap: 8 },
  cardMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  readTime: { fontSize: 11, color: theme.colors.mutedFg },
  cardTitle: { fontSize: 14, fontWeight: '700', color: theme.colors.foreground, lineHeight: 20 },
  detailTopBar: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 20, paddingVertical: 10,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 14,
    backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center',
    ...theme.shadow.card,
  },
  detailHero: { width: '100%', height: 220 },
  detailContent: { padding: 20, gap: 16 },
  detailTitle: { fontSize: 22, fontWeight: '900', color: theme.colors.primaryDeep, lineHeight: 28 },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  authorName: { fontSize: 13, fontWeight: '700', color: theme.colors.foreground },
  authorMeta: { fontSize: 11, color: theme.colors.mutedFg, marginTop: 2 },
  body: { fontSize: 14, lineHeight: 22, color: '#4A3040' },
});