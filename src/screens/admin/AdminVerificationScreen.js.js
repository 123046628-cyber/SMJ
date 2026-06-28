import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import StatusBarCustom from '../../components/common/StatusBarCustom';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';

const pendingDoctors = [
  { name: 'Dr. Pedro Lima Castro', specialty: 'Ginecología', university: 'UNAM · 2018', cedula: '8847291' },
  { name: 'Dra. Camila Flores', specialty: 'Neonatología', university: 'IPN · 2020', cedula: '9912034' },
  { name: 'Dr. Roberto Sánchez', specialty: 'Medicina Fetal', university: 'UAG · 2016', cedula: '7723801' },
];

export default function AdminVerificationScreen() {
  const [doctors, setDoctors] = useState(pendingDoctors);
  const [swipeIdx, setSwipeIdx] = useState(null);

  const handle = (idx, action) => {
    setSwipeIdx(idx);
    setTimeout(() => {
      setDoctors(d => d.filter((_, i) => i !== idx));
      setSwipeIdx(null);
    }, 400);
  };

  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <View style={styles.header}>
        <Text style={styles.title}>Verificación</Text>
        <Text style={styles.subtitle}>{doctors.length} solicitudes pendientes</Text>
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {doctors.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}><Ionicons name="checkmark" size={28} color="#4CAF50" /></View>
            <Text style={styles.emptyText}>Todas las solicitudes procesadas</Text>
          </View>
        ) : (
          doctors.map((d, i) => (
            <View key={d.cedula} style={[styles.card, swipeIdx === i && styles.cardSwiped]}>
              <View style={styles.cardHeader}>
                <Avatar name={d.name} size={52} />
                <View style={styles.cardInfo}>
                  <Text style={styles.cardName}>{d.name}</Text>
                  <Text style={styles.cardSpecialty}>{d.specialty}</Text>
                  <Text style={styles.cardUniversity}>{d.university}</Text>
                </View>
                <Badge label="Pendiente" color="orange" />
              </View>
              <View style={styles.cedulaBox}>
                <Text style={styles.cedulaLabel}>Cédula profesional</Text>
                <Text style={styles.cedulaValue}>{d.cedula}</Text>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity style={[styles.actionBtn, styles.rejectBtn]} onPress={() => handle(i, 'reject')}>
                  <Ionicons name="close-outline" size={16} color={ROSE} />
                  <Text style={styles.rejectText}>Rechazar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionBtn, styles.approveBtn]} onPress={() => handle(i, 'approve')}>
                  <Ionicons name="checkmark-outline" size={16} color="#fff" />
                  <Text style={styles.approveText}>Aprobar</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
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
    paddingBottom: 80,
    gap: 16,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 4,
  },

  cardSwiped: {
    opacity: 0,
    transform: [
      {
        translateX: 100,
      },
    ],
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },

  cardInfo: {
    flex: 1,
  },

  cardName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1023',
  },

  cardSpecialty: {
    fontSize: 12,
    color: GRAY,
  },

  cardUniversity: {
    fontSize: 12,
    color: GRAY,
  },

  cedulaBox: {
    backgroundColor: '#FFF0F4',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },

  cedulaLabel: {
    fontSize: 12,
    color: GRAY,
  },

  cedulaValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A1023',
    marginTop: 2,
  },

  actions: {
    flexDirection: 'row',
    gap: 12,
  },

  actionBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  rejectBtn: {
    backgroundColor: '#FCE4EC',
  },

  approveBtn: {
    backgroundColor: '#4CAF50',
  },

  rejectText: {
    color: ROSE,
    fontWeight: 'bold',
  },

  approveText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },

  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: {
    fontSize: 14,
    fontWeight: '600',
    color: GRAY,
    marginTop: 12,
  },
});