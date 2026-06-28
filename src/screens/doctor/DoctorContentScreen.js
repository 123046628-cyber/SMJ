import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import StatusBarCustom from '../../components/common/StatusBarCustom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const initialArticles = [
  { title: 'Signos de alarma en el tercer trimestre', tag: 'Clínico', date: '20 jun 2026' },
  { title: 'Protocolos de atención prenatal 2026', tag: 'Protocolo', date: '15 jun 2026' },
  { title: 'Nutrición y suplementación en el embarazo', tag: 'Nutrición', date: '10 jun 2026' },
];

export default function DoctorContentScreen() {
  const [articles, setArticles] = useState(initialArticles);
  const [showModal, setShowModal] = useState(false);
  const [editIdx, setEditIdx] = useState(null);
  const [form, setForm] = useState({ title: '', tag: '', content: '' });

  const openCreate = () => { setForm({ title: '', tag: '', content: '' }); setEditIdx(null); setShowModal(true); };
  const openEdit = (i) => { setForm({ title: articles[i].title, tag: articles[i].tag, content: '' }); setEditIdx(i); setShowModal(true); };
  const save = () => {
    if (editIdx !== null) {
      const updated = [...articles];
      updated[editIdx] = { ...updated[editIdx], title: form.title, tag: form.tag };
      setArticles(updated);
    } else {
      setArticles([...articles, { title: form.title, tag: form.tag, date: '23 jun 2026' }]);
    }
    setShowModal(false);
  };
  const del = (i) => setArticles(articles.filter((_, idx) => idx !== i));

  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <View style={styles.header}>
        <Text style={styles.title}>Contenido</Text>
        <Text style={styles.subtitle}>Artículos publicados</Text>
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {articles.map((a, i) => (
          <View key={i} style={styles.card}>
            <View style={styles.iconBox}>
              <Ionicons name="document-text-outline" size={18} color={ROSE} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{a.title}</Text>
              <View style={styles.cardMeta}>
                <Badge label={a.tag} color="rose" />
                <Text style={styles.cardDate}>{a.date}</Text>
              </View>
            </View>
            <View style={styles.cardActions}>
              <TouchableOpacity style={styles.actionBtn} onPress={() => openEdit(i)}>
                <Ionicons name="create-outline" size={14} color={ROSE} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn} onPress={() => del(i)}>
                <Ionicons name="trash-outline" size={14} color="#E53935" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={openCreate}>
        <Ionicons name="add" size={24} color="#fff" />
      </TouchableOpacity>

      {showModal && (
        <View style={styles.overlay}>
          <TouchableOpacity style={styles.overlayBg} onPress={() => setShowModal(false)} />
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>{editIdx !== null ? 'Editar artículo' : 'Nuevo artículo'}</Text>
            <Input label="Título" placeholder="Título del artículo" value={form.title} onChangeText={v => setForm({...form, title: v})} />
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Categoría</Text>
              <View style={styles.selectWrapper}>
                <TextInput
                  style={styles.selectInput}
                  value={form.tag}
                  onChangeText={v => setForm({...form, tag: v})}
                  placeholder="Seleccionar"
                />
              </View>
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Contenido</Text>
              <TextInput
                style={styles.textArea}
                value={form.content}
                onChangeText={v => setForm({...form, content: v})}
                placeholder="Escribe el contenido aquí..."
                multiline
                numberOfLines={5}
              />
            </View>
            <Button title={editIdx !== null ? 'Guardar cambios' : 'Publicar artículo'} onPress={save} />
            <TouchableOpacity onPress={() => setShowModal(false)} style={styles.closeSheet}>
              <Text style={styles.closeText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PINK_BG,
  },

  header: {
    paddingHorizontal: 24,
    paddingVertical: 8,
  },

  title: {
    fontSize: 28,
    fontWeight: '900',
    color: PRIMARY_DARK,
  },

  subtitle: {
    fontSize: 12,
    color: GRAY,
    marginTop: 2,
  },

  list: {
    paddingHorizontal: 24,
    paddingBottom: 100,
    gap: 12,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 2,
  },

  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFF0F4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  cardContent: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1023',
  },

  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },

  cardDate: {
    fontSize: 12,
    color: GRAY,
  },

  cardActions: {
    flexDirection: 'row',
    gap: 4,
  },

  actionBtn: {
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: '#FFF0F4',
    justifyContent: 'center',
    alignItems: 'center',
  },

  fab: {
    position: 'absolute',
    bottom: 100,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: ROSE,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 8,
  },

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    zIndex: 50,
  },

  overlayBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(26,16,35,0.5)',
  },

  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    gap: 16,
    maxHeight: '80%',
  },

  sheetHandle: {
    width: 48,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E0E0E0',
    alignSelf: 'center',
    marginBottom: 8,
  },

  sheetTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1023',
  },

  field: {
    gap: 4,
  },

  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: PRIMARY_DARK,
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

  textArea: {
    backgroundColor: '#FFF0F4',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(216,27,96,0.15)',
    padding: 12,
    fontSize: 14,
    color: '#1A1023',
    minHeight: 100,
    textAlignVertical: 'top',
  },

  closeSheet: {
    alignItems: 'center',
    paddingVertical: 8,
  },

  closeText: {
    fontSize: 14,
    fontWeight: '600',
    color: GRAY,
  },
});