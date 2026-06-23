import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../theme';

const quickActions = [
  { icon: 'user', label: 'Datos\npersonales', bg: '#FCE4EC' },
  { icon: 'heart', label: 'Consejos\nde salud', bg: '#F3E5F5' },
  { icon: 'info', label: 'Sobre\nnosotros', bg: '#E8F5E9' },
  { icon: 'activity', label: 'Especialistas', bg: '#E3F2FD' },
  { icon: 'book-open', label: 'Artículos', bg: '#FFF9C4' },
  { icon: 'calendar', label: 'Citas', bg: '#FCE4EC' },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.date}>Lunes, 23 junio</Text>
            <Text style={styles.greeting}>Bienvenida/o,{'\n'}Ana García 👋</Text>
          </View>
          <View>
            <TouchableOpacity style={styles.bellBtn}>
              <Feather name="bell" size={20} color={theme.colors.primary} />
            </TouchableOpacity>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </View>
        </View>

        {/* Pregnancy card */}
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.primaryDeep]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={styles.pregnancyCard}
        >
          <Text style={styles.pcLabel}>Estado actual</Text>
          <Text style={styles.pcTitle}>Semana 24 de embarazo</Text>
          <View style={styles.pcRow}>
            <View>
              <Text style={styles.pcSub}>Próxima cita</Text>
              <Text style={styles.pcValue}>28 jun, 10:00am</Text>
            </View>
            <View style={styles.pcDivider} />
            <View>
              <Text style={styles.pcSub}>Dr. Rodríguez</Text>
              <Text style={styles.pcValue}>Ginecología</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Quick actions */}
        <Text style={styles.sectionTitle}>Accesos rápidos</Text>
        <View style={styles.grid}>
          {quickActions.map((a, i) => (
            <TouchableOpacity key={i} activeOpacity={0.8} style={styles.gridItem}>
              <View style={[styles.gridIcon, { backgroundColor: a.bg }]}>
                <Feather name={a.icon as any} size={22} color={theme.colors.primary} />
              </View>
              <Text style={styles.gridLabel}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent articles */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Artículos recientes</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Ver todos</Text>
          </TouchableOpacity>
        </View>

        {[
          { title: 'Alimentación en el segundo trimestre', time: '5 min', tag: 'Nutrición',
            img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=80&h=80&fit=crop&auto=format' },
          { title: 'Ejercicios seguros durante el embarazo', time: '8 min', tag: 'Bienestar',
            img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=80&h=80&fit=crop&auto=format' },
        ].map((a, i) => (
          <View key={i} style={styles.articleCard}>
            <Image source={{ uri: a.img }} style={styles.articleImg} />
            <View style={{ flex: 1 }}>
              <View style={styles.articleBadge}>
                <Text style={styles.articleBadgeText}>{a.tag}</Text>
              </View>
              <Text style={styles.articleTitle}>{a.title}</Text>
              <Text style={styles.articleTime}>{a.time} de lectura</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  content: { paddingHorizontal: 20, paddingBottom: 40, gap: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingTop: 8 },
  date: { fontSize: 12, color: theme.colors.mutedFg },
  greeting: { fontSize: 22, fontWeight: '900', color: theme.colors.primaryDeep, marginTop: 2 },
  bellBtn: {
    width: 44, height: 44, backgroundColor: '#fff',
    borderRadius: 14, alignItems: 'center', justifyContent: 'center',
    ...theme.shadow.card,
  },
  badge: {
    position: 'absolute', top: -4, right: -4, width: 18, height: 18,
    borderRadius: 9, backgroundColor: theme.colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 9, fontWeight: '700' },
  pregnancyCard: { borderRadius: 24, padding: 20, gap: 12, overflow: 'hidden', ...theme.shadow.primary },
  pcLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: '600' },
  pcTitle: { color: '#fff', fontSize: 18, fontWeight: '800' },
  pcRow: { flexDirection: 'row', gap: 16, alignItems: 'center' },
  pcSub: { color: 'rgba(255,255,255,0.65)', fontSize: 11 },
  pcValue: { color: '#fff', fontWeight: '700', fontSize: 13 },
  pcDivider: { width: 1, height: 32, backgroundColor: 'rgba(255,255,255,0.3)' },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: theme.colors.foreground },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  seeAll: { fontSize: 12, fontWeight: '700', color: theme.colors.primary },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  gridItem: {
    width: '30%', backgroundColor: '#fff', borderRadius: 18,
    padding: 14, alignItems: 'center', gap: 8,
    ...theme.shadow.card,
  },
  gridIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  gridLabel: { fontSize: 10, fontWeight: '700', textAlign: 'center', color: theme.colors.foreground },
  articleCard: {
    backgroundColor: '#fff', borderRadius: 18, padding: 14,
    flexDirection: 'row', gap: 12, ...theme.shadow.card,
  },
  articleImg: { width: 68, height: 68, borderRadius: 14 },
  articleBadge: {
    backgroundColor: '#FCE4EC', borderRadius: 999,
    paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start',
  },
  articleBadgeText: { fontSize: 10, fontWeight: '700', color: theme.colors.primaryDeep },
  articleTitle: { fontSize: 13, fontWeight: '700', color: theme.colors.foreground, marginTop: 4 },
  articleTime: { fontSize: 11, color: theme.colors.mutedFg, marginTop: 4 },
});