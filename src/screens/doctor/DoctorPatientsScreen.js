import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import StatusBarCustom from '../../components/common/StatusBarCustom';
import Avatar from '../../components/common/Avatar';
import Button from '../../components/common/Button';

const patients = [
  { name: 'Ana García López', age: 28, week: 24, last: '20 jun 2026', diagnosis: 'Embarazo normal, control prenatal' },
  { name: 'María Torres Ruiz', age: 32, week: 36, last: '18 jun 2026', diagnosis: 'Hipertensión gestacional leve' },
  { name: 'Sofía Mendoza Pérez', age: 25, week: 18, last: '15 jun 2026', diagnosis: 'Control primer trimestre' },
  { name: 'Valentina Cruz Silva', age: 30, week: 12, last: '10 jun 2026', diagnosis: 'Embarazo gemelar en seguimiento' },
];

export default function DoctorPatientsScreen() {
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [diagnosis, setDiagnosis] = useState('');

  const filtered = patients.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <View style={styles.header}>
        <Text style={styles.title}>Pacientes</Text>
      </View>
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={16} color="#F48FB1" style={styles.searchIcon} />
        <TextInput style={styles.searchInput} placeholder="Buscar paciente..." value={search} onChangeText={setSearch} />
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.map((p, index) => (
          <View key={index} style={styles.card}>
            <Avatar name={p.name} size={48} />
            <View style={styles.cardContent}>
              <Text style={styles.patientName}>{p.name}</Text>
              <Text style={styles.patientMeta}>{p.age} años • Semana {p.week} • Última cita: {p.last}</Text>
              <Text style={styles.patientDiagnosis}>{p.diagnosis}</Text>
            </View>
            <TouchableOpacity style={styles.editButton} onPress={() => { setEditing(index); setDiagnosis(p.diagnosis); }}>
              <Ionicons name="create-outline" size={14} color={ROSE} />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {editing !== null && (
        <View style={styles.overlay}>
          <TouchableOpacity style={styles.overlayBg} onPress={() => setEditing(null)} />
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <Avatar name={patients[editing].name} size={40} />
              <View>
                <Text style={styles.sheetName}>{patients[editing].name}</Text>
                <Text style={styles.sheetSub}>Editar diagnóstico</Text>
              </View>
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Diagnóstico / Notas clínicas</Text>
              <TextInput
                style={styles.textArea}
                value={diagnosis}
                onChangeText={setDiagnosis}
                multiline
                numberOfLines={4}
              />
            </View>
            <Button title="Guardar cambios" onPress={() => setEditing(null)} />
            <TouchableOpacity onPress={() => setEditing(null)} style={styles.closeSheet}>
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

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 24,
    marginVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(216,27,96,0.12)',
  },

  searchIcon: {
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14,
    color: '#1A1023',
  },

  list: {
    paddingHorizontal: 24,
    paddingBottom: 80,
    gap: 12,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 2,
  },

  cardContent: {
    flex: 1,
    marginLeft: 12,
  },

  patientName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1023',
  },

  patientMeta: {
    fontSize: 12,
    color: GRAY,
    marginTop: 2,
  },

  patientDiagnosis: {
    fontSize: 12,
    color: PRIMARY_DARK,
    fontWeight: '500',
    marginTop: 4,
  },

  editButton: {
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: '#FFF0F4',
    justifyContent: 'center',
    alignItems: 'center',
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
  },

  sheetHandle: {
    width: 48,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E0E0E0',
    alignSelf: 'center',
    marginBottom: 8,
  },

  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  sheetName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1023',
  },

  sheetSub: {
    fontSize: 12,
    color: GRAY,
  },

  field: {
    gap: 4,
  },

  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: PRIMARY_DARK,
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