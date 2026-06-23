import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  TextInput, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { theme } from '../../theme';
import Avatar from '../../components/Avatar';
import Badge from '../../components/Badge';
import BottomSheet from '../../components/BottomSheet';
import PrimaryButton from '../../components/PrimaryButton';

const doctors = [
  { name: 'Dra. María Rodríguez', specialty: 'Ginecología y Obstetricia', rating: 4.9, reviews: 128, available: true },
  { name: 'Dr. Carlos Méndez', specialty: 'Medicina Materno-Fetal', rating: 4.8, reviews: 94, available: true },
  { name: 'Dra. Laura Vega', specialty: 'Neonatología', rating: 4.7, reviews: 76, available: false },
  { name: 'Dr. Andrés Torres', specialty: 'Ultrasonido Obstétrico', rating: 4.9, reviews: 112, available: true },
];

export default function SpecialistsScreen() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<number | null>(null);

  const filtered = doctors.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Especialistas</Text>
        <Text style={styles.subtitle}>{filtered.length} médicos disponibles</Text>
      </View>

      <View style={styles.searchWrap}>
        <Feather name="search" size={16} color={theme.colors.accent} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar especialista..."
          placeholderTextColor={theme.colors.mutedFg}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <TouchableOpacity style={styles.card} onPress={() => setSelected(index)} activeOpacity={0.85}>
            <Avatar name={item.name} size={56} />
            <View style={{ flex: 1 }}>
              <View style={styles.cardRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.docName}>{item.name}</Text>
                  <Text style={styles.docSpec}>{item.specialty}</Text>
                </View>
                <Badge label={item.available ? 'Disponible' : 'No disponible'}
                  color={item.available ? 'green' : 'gray'} />
              </View>
              <View style={styles.cardFooter}>
                <View style={styles.ratingRow}>
                  <Feather name="star" size={12} color="#FFB300" />
                  <Text style={styles.rating}>{item.rating}</Text>
                  <Text style={styles.reviews}>{item.reviews} reseñas</Text>
                </View>
                <TouchableOpacity style={styles.contactBtn}>
                  <Text style={styles.contactText}>Contactar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      <BottomSheet visible={selected !== null} onClose={() => setSelected(null)}>
        {selected !== null && (
          <View style={{ gap: 20, paddingBottom: 8 }}>
            <View style={styles.sheetHeader}>
              <Avatar name={doctors[selected].name} size={64} />
              <View>
                <Text style={styles.sheetName}>{doctors[selected].name}</Text>
                <Text style={styles.sheetSpec}>{doctors[selected].specialty}</Text>
                <View style={styles.ratingRow}>
                  <Feather name="star" size={12} color="#FFB300" />
                  <Text style={styles.rating}>{doctors[selected].rating}</Text>
                  <Text style={styles.reviews}>({doctors[selected].reviews})</Text>
                </View>
              </View>
            </View>
            <View style={styles.actionRow}>
              {[
                { icon: 'phone', label: 'Llamar' },
                { icon: 'video', label: 'Video' },
                { icon: 'message-circle', label: 'Chat' },
              ].map((a, i) => (
                <TouchableOpacity key={i} style={styles.actionBtn}>
                  <Feather name={a.icon as any} size={18} color={theme.colors.primary} />
                  <Text style={styles.actionLabel}>{a.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <PrimaryButton label="Solicitar cita" onPress={() => setSelected(null)} />
          </View>
        )}
      </BottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingHorizontal: 20, paddingTop: 8, gap: 2 },
  title: { fontSize: 24, fontWeight: '900', color: theme.colors.primaryDeep },
  subtitle: { fontSize: 12, color: theme.colors.mutedFg },
  searchWrap: {
    margin: 20, backgroundColor: '#fff', borderRadius: theme.radius.lg,
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1.5, borderColor: theme.colors.border, ...theme.shadow.card,
  },
  searchIcon: { marginLeft: 14 },
  searchInput: {
    flex: 1, paddingVertical: 14, paddingHorizontal: 10, fontSize: 14,
    color: theme.colors.foreground,
  },
  list: { paddingHorizontal: 20, gap: 12, paddingBottom: 40 },
  card: {
    backgroundColor: '#fff', borderRadius: 20, padding: 16,
    flexDirection: 'row', gap: 14, ...theme.shadow.card,
  },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  docName: { fontSize: 14, fontWeight: '700', color: theme.colors.foreground },
  docSpec: { fontSize: 12, color: theme.colors.mutedFg, marginTop: 2 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rating: { fontSize: 12, fontWeight: '700', color: theme.colors.foreground },
  reviews: { fontSize: 11, color: theme.colors.mutedFg },
  contactBtn: {
    backgroundColor: theme.colors.primary, borderRadius: 12,
    paddingHorizontal: 12, paddingVertical: 6,
  },
  contactText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  sheetHeader: { flexDirection: 'row', gap: 16, alignItems: 'center' },
  sheetName: { fontSize: 18, fontWeight: '800', color: theme.colors.foreground },
  sheetSpec: { fontSize: 13, color: theme.colors.mutedFg, marginTop: 2 },
  actionRow: { flexDirection: 'row', gap: 12 },
  actionBtn: {
    flex: 1, backgroundColor: theme.colors.inputBg, borderRadius: 16,
    paddingVertical: 14, alignItems: 'center', gap: 6,
  },
  actionLabel: { fontSize: 11, fontWeight: '700', color: theme.colors.primaryDeep },
});