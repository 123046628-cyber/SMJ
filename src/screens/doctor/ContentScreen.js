import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  TextInput, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../theme';
import Badge from '../../components/Badge';
import BottomSheet from '../../components/BottomSheet';
import PrimaryButton from '../../components/PrimaryButton';
import InputField from '../../components/InputField';

const initialArticles = [
  { id: '1', title: 'Signos de alarma en el tercer trimestre', tag: 'Clínico', date: '20 jun 2026' },
  { id: '2', title: 'Protocolos de atención prenatal 2026', tag: 'Protocolo', date: '15 jun 2026' },
  { id: '3', title: 'Nutrición y suplementación en el embarazo', tag: 'Nutrición', date: '10 jun 2026' },
];

export default function ContentScreen() {
  const [articles, setArticles] = useState(initialArticles);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState('');
  const [body, setBody] = useState('');

  const openCreate = () => { setTitle(''); setTag(''); setBody(''); setEditId(null); setShowModal(true); };
  const openEdit = (id: string) => {
    const a = articles.find(x => x.id === id)!;
    setTitle(a.title); setTag(a.tag); setBody(''); setEditId(id); setShowModal(true);
  };
  const save = () => {
    if (editId) {
      setArticles(a => a.map(x => x.id === editId ? { ...x, title, tag } : x));
    } else {
      setArticles(a => [...a, { id: String(Date.now()), title, tag, date: '23 jun 2026' }]);
    }
    setShowModal(false);
  };
  const del = (id: string) => setArticles(a => a.filter(x => x.id !== id));

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Contenido</Text>
        <Text style={styles.sub}>Artículos publicados</Text>
      </View>

      <FlatList
        data={articles}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.iconBox}>
              <Feather name="file-text" size={18} color={theme.colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
              <View style={styles.cardMeta}>
                <Badge label={item.tag} color="rose" />
                <Text style={styles.cardDate}>{item.date}</Text>
              </View>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity style={styles.editBtn} onPress={() => openEdit(item.id)}>
                <Feather name="edit-3" size={13} color={theme.colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.delBtn} onPress={() => del(item.id)}>
                <Feather name="trash-2" size={13} color={theme.colors.red} />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* FAB */}
      <TouchableOpacity onPress={openCreate} style={styles.fab} activeOpacity={0.85}>
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.primaryDark]}
          style={styles.fabGrad}>
          <Feather name="plus" size={26} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>

      {/* Create / Edit sheet */}
      <BottomSheet visible={showModal} onClose={() => setShowModal(false)}>
        <View style={{ gap: 16, paddingBottom: 8 }}>
          <Text style={styles.modalTitle}>{editId ? 'Editar artículo' : 'Nuevo artículo'}</Text>
          <InputField label="Título" placeholder="Título del artículo"
            value={title} onChangeText={setTitle} />
          <View style={{ gap: 6 }}>
            <Text style={styles.fieldLabel}>Categoría</Text>
            <View style={styles.tagRow}>
              {['Clínico', 'Nutrición', 'Protocolo', 'Bienestar'].map(t => (
                <TouchableOpacity key={t} onPress={() => setTag(t)}
                  style={[styles.tagChip, tag === t && styles.tagChipActive]}>
                  <Text style={[styles.tagText, tag === t && styles.tagTextActive]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View style={{ gap: 6 }}>
            <Text style={styles.fieldLabel}>Contenido</Text>
            <TextInput
              style={styles.bodyInput}
              value={body}
              onChangeText={setBody}
              placeholder="Escribe el contenido aquí..."
              placeholderTextColor={theme.colors.mutedFg}
              multiline numberOfLines={6}
              textAlignVertical="top"
            />
          </View>
          <PrimaryButton label={editId ? 'Guardar cambios' : 'Publicar artículo'} onPress={save} />
        </View>
      </BottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingHorizontal: 20, paddingTop: 8, marginBottom: 8 },
  title: { fontSize: 24, fontWeight: '900', color: theme.colors.primaryDeep },
  sub: { fontSize: 12, color: theme.colors.mutedFg },
  list: { paddingHorizontal: 20, gap: 12, paddingBottom: 100 },
  card: {
    backgroundColor: '#fff', borderRadius: 18, padding: 14,
    flexDirection: 'row', alignItems: 'flex-start', gap: 12,
    ...theme.shadow.card,
  },
  iconBox: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: theme.colors.inputBg,
    alignItems: 'center', justifyContent: 'center', marginTop: 2,
  },
  cardTitle: { fontSize: 13, fontWeight: '700', color: theme.colors.foreground, lineHeight: 18 },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  cardDate: { fontSize: 11, color: theme.colors.mutedFg },
  actions: { gap: 6 },
  editBtn: {
    width: 32, height: 32, borderRadius: 10,
    backgroundColor: theme.colors.inputBg, alignItems: 'center', justifyContent: 'center',
  },
  delBtn: {
    width: 32, height: 32, borderRadius: 10,
    backgroundColor: '#FCE4EC', alignItems: 'center', justifyContent: 'center',
  },
  fab: {
    position: 'absolute', bottom: 100, right: 20,
    borderRadius: 28, overflow: 'hidden',
    shadowColor: theme.colors.primary, shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4, shadowRadius: 16, elevation: 10,
  },
  fabGrad: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center' },
  modalTitle: { fontSize: 18, fontWeight: '800', color: theme.colors.foreground },
  fieldLabel: { fontSize: 12, fontWeight: '700', color: theme.colors.primaryDeep },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tagChip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12,
    backgroundColor: theme.colors.inputBg,
  },
  tagChipActive: { backgroundColor: theme.colors.primary },
  tagText: { fontSize: 12, fontWeight: '600', color: theme.colors.primaryDeep },
  tagTextActive: { color: '#fff' },
  bodyInput: {
    backgroundColor: theme.colors.inputBg, borderRadius: theme.radius.md,
    borderWidth: 1.5, borderColor: theme.colors.border,
    padding: 14, fontSize: 14, color: theme.colors.foreground, minHeight: 120,
  },
});