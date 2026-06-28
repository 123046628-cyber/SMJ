import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import StatusBarCustom from '../../components/common/StatusBarCustom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { doctors, appointments } from '../../data/mockData';

export default function PatientAppointmentsScreen() {
  const [tab, setTab] = useState('mis_citas');
  const [selDoctor, setSelDoctor] = useState(-1);
  const [selDate, setSelDate] = useState('');
  const [selTime, setSelTime] = useState('');

  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <View style={styles.header}>
        <Text style={styles.title}>Citas</Text>
      </View>

      <View style={styles.tabContainer}>
        <View style={styles.tabWrapper}>
          <TouchableOpacity
            style={[styles.tab, tab === 'solicitar' && styles.tabActive]}
            onPress={() => setTab('solicitar')}
          >
            <Text style={[styles.tabText, tab === 'solicitar' && styles.tabTextActive]}>
              Solicitar cita
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, tab === 'mis_citas' && styles.tabActive]}
            onPress={() => setTab('mis_citas')}
          >
            <Text style={[styles.tabText, tab === 'mis_citas' && styles.tabTextActive]}>
              Mis citas
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {tab === 'solicitar' ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Nueva cita</Text>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Especialista</Text>
              <View style={styles.selectWrapper}>
                <TextInput
                  style={styles.selectInput}
                  value={selDoctor >= 0 ? doctors[selDoctor].name : ''}
                  placeholder="Seleccionar médico"
                  placeholderTextColor={GRAY}
                  editable={false}
                />
              </View>
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Fecha</Text>
              <TextInput
                style={styles.dateInput}
                value={selDate}
                onChangeText={setSelDate}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={GRAY}
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Horario disponible</Text>
              <View style={styles.timeGrid}>
                {['9:00 AM','10:00 AM','11:00 AM','3:00 PM','4:00 PM','5:00 PM'].map(t => (
                  <TouchableOpacity
                    key={t}
                    style={[styles.timeSlot, selTime === t && styles.timeSlotSelected]}
                    onPress={() => setSelTime(t)}
                  >
                    <Text style={[styles.timeText, selTime === t && styles.timeTextSelected]}>
                      {t}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <Button title="Solicitar cita" onPress={() => {}} />
          </View>
        ) : (
          <View style={styles.list}>
            {appointments.map((item, index) => (
              <View key={index} style={[styles.appointmentCard, { borderLeftColor: item.status === 'approved' ? '#4CAF50' : item.status === 'proposed' ? '#FF9800' : '#F48FB1' }]}>
                <View style={styles.appointmentHeader}>
                  <View>
                    <Text style={styles.appointmentDoctor}>{item.doctor}</Text>
                    <Text style={styles.appointmentSpecialty}>{item.specialty}</Text>
                  </View>
                  <Badge
                    label={item.status === 'approved' ? 'Aprobada' : item.status === 'proposed' ? 'Nueva fecha' : 'Pendiente'}
                    color={item.status === 'approved' ? 'green' : item.status === 'proposed' ? 'orange' : 'rose'}
                  />
                </View>
                <View style={styles.appointmentDetails}>
                  <View style={styles.detailItem}>
                    <Ionicons name="calendar-outline" size={13} color="#F48FB1" />
                    <Text style={styles.detailText}>{item.date}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Ionicons name="time-outline" size={13} color="#F48FB1" />
                    <Text style={styles.detailText}>{item.time}</Text>
                  </View>
                </View>
                {item.status === 'approved' && (
                  <TouchableOpacity style={styles.meetButton}>
                    <Ionicons name="videocam-outline" size={14} color="#fff" />
                    <Text style={styles.meetText}>Unirse a Google Meet</Text>
                  </TouchableOpacity>
                )}
                {item.status === 'proposed' && (
                  <View style={styles.proposedContainer}>
                    <Text style={styles.proposedText}>Nueva propuesta: {item.proposedDate}</Text>
                    <View style={styles.proposedActions}>
                      <TouchableOpacity style={[styles.proposedBtn, styles.acceptBtn]}>
                        <Text style={styles.proposedBtnText}>Aceptar</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={[styles.proposedBtn, styles.rejectBtn]}>
                        <Text style={styles.proposedBtnText}>Rechazar</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
              </View>
            ))}
          </View>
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

  tabContainer: {
    paddingHorizontal: 24,
    marginVertical: 8,
  },

  tabWrapper: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 4,
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 2,
  },

  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },

  tabActive: {
    backgroundColor: ROSE,
  },

  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: GRAY,
  },

  tabTextActive: {
    color: '#fff',
  },

  scrollContent: {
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
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 2,
    gap: 16,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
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

  dateInput: {
    backgroundColor: '#FFF0F4',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(216,27,96,0.15)',
    paddingVertical: 14,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#1A1023',
  },

  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  timeSlot: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#FFF0F4',
  },

  timeSlotSelected: {
    backgroundColor: ROSE,
  },

  timeText: {
    fontSize: 12,
    fontWeight: '600',
    color: PRIMARY_DARK,
  },

  timeTextSelected: {
    color: '#fff',
  },

  list: {
    gap: 12,
  },

  appointmentCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 4,
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 2,
    gap: 8,
  },

  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  appointmentDoctor: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1023',
  },

  appointmentSpecialty: {
    fontSize: 12,
    color: GRAY,
  },

  appointmentDetails: {
    flexDirection: 'row',
    gap: 16,
  },

  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  detailText: {
    fontSize: 12,
    color: '#1A1023',
  },

  meetButton: {
    backgroundColor: '#1E88E5',
    borderRadius: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  meetText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },

  proposedContainer: {
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },

  proposedText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#E65100',
  },

  proposedActions: {
    flexDirection: 'row',
    gap: 8,
  },

  proposedBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
  },

  acceptBtn: {
    backgroundColor: '#4CAF50',
  },

  rejectBtn: {
    backgroundColor: '#FCE4EC',
  },

  proposedBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
  },
});