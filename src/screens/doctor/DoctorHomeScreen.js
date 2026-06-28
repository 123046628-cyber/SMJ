import React, { useState, useContext } from 'react';
import {View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { AuthContext } from '../../context/AuthContext';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import StatusBarCustom from '../../components/common/StatusBarCustom';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

const docAppointments = [
  { patient: 'Ana García López', age: 28, week: 24, date: '23 jul', time: '10:00 AM', status: 'pending' },
  { patient: 'María Torres Ruiz', age: 32, week: 36, date: '23 jul', time: '11:30 AM', status: 'confirmed' },
  { patient: 'Sofía Mendoza', age: 25, week: 18, date: '24 jul', time: '9:00 AM', status: 'pending' },
  { patient: 'Valentina Cruz', age: 30, week: 12, date: '25 jul', time: '4:00 PM', status: 'confirmed' },
];

export default function DoctorHomeScreen() {
  const { user } = useContext(AuthContext);
  const doctorName = user?.name || 'Dr.';
  const [tab, setTab] = useState('pending');
  const [detail, setDetail] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [showCancel, setShowCancel] = useState(false);

  const filtered = docAppointments.filter(a => a.status === tab);

  if (detail !== null) {
    const app = docAppointments[detail];
    return (
      <View style={styles.container}>
        <StatusBarCustom />
        <View style={styles.detailHeader}>
          <TouchableOpacity onPress={() => setDetail(null)} style={styles.backButton}>
            <Ionicons name="chevron-back" size={20} color={ROSE} />
          </TouchableOpacity>
          <Text style={styles.detailTitle}>Detalle de cita</Text>
        </View>
        <ScrollView contentContainerStyle={styles.detailContent}>
          <View style={styles.detailCard}>
            <View style={styles.detailPatient}>
              <Avatar name={app.patient} size={56} />
              <View>
                <Text style={styles.detailPatientName}>{app.patient}</Text>
                <Text style={styles.detailPatientMeta}>{app.age} años • Semana {app.week} de gestación</Text>
              </View>
            </View>
            <View style={styles.detailGrid}>
              <View style={styles.detailItemBox}><Text style={styles.detailItemLabel}>Fecha</Text><Text style={styles.detailItemValue}>{app.date}</Text></View>
              <View style={styles.detailItemBox}><Text style={styles.detailItemLabel}>Hora</Text><Text style={styles.detailItemValue}>{app.time}</Text></View>
              <View style={styles.detailItemBox}><Text style={styles.detailItemLabel}>Tipo</Text><Text style={styles.detailItemValue}>Consulta prenatal</Text></View>
              <View style={styles.detailItemBox}><Text style={styles.detailItemLabel}>Estado</Text><Text style={styles.detailItemValue}>{app.status === 'pending' ? 'Pendiente' : 'Confirmada'}</Text></View>
            </View>
          </View>
          {app.status === 'pending' && (
            <View style={styles.actionRow}>
              <TouchableOpacity style={[styles.actionBtn, styles.acceptBtn]}><Ionicons name="checkmark" size={18} color="#fff" /><Text style={styles.actionBtnText}>Aceptar</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtn, styles.rejectBtn]}><Ionicons name="close" size={18} color={ROSE} /><Text style={styles.actionBtnTextReject}>Rechazar</Text></TouchableOpacity>
            </View>
          )}
          <TouchableOpacity style={styles.cancelButton} onPress={() => setShowCancel(true)}>
            <Text style={styles.cancelText}>Cancelar cita</Text>
          </TouchableOpacity>
        </ScrollView>

        {showCancel && (
          <View style={styles.overlay}>
            <TouchableOpacity style={styles.overlayBg} onPress={() => setShowCancel(false)} />
            <View style={styles.sheet}>
              <View style={styles.sheetHandle} />
              <Text style={styles.sheetTitle}>Cancelar cita</Text>
              <View style={styles.field}>
                <Text style={styles.fieldLabel}>Motivo de cancelación *</Text>
                <TextInput
                  style={styles.textArea}
                  value={cancelReason}
                  onChangeText={setCancelReason}
                  placeholder="Describe el motivo..."
                  multiline
                  numberOfLines={4}
                />
              </View>
              <Button title="Confirmar cancelación" onPress={() => setShowCancel(false)} />
              <TouchableOpacity onPress={() => setShowCancel(false)} style={styles.closeSheet}>
                <Text style={styles.closeText}>Volver</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Mis Citas</Text>
          <Text style={styles.subtitle}>{doctorName}</Text>
        </View>
        <TouchableOpacity style={styles.bellButton}>
          <Ionicons name="notifications-outline" size={20} color={ROSE} />
        </TouchableOpacity>
      </View>

      <View style={styles.stats}>
        <View style={styles.statItem}><Text style={[styles.statValue, { color: ROSE }]}>4</Text><Text style={styles.statLabel}>Hoy</Text></View>
        <View style={styles.statItem}><Text style={[styles.statValue, { color: '#4CAF50' }]}>12</Text><Text style={styles.statLabel}>Esta semana</Text></View>
        <View style={styles.statItem}><Text style={[styles.statValue, { color: '#FF9800' }]}>3</Text><Text style={styles.statLabel}>Pendientes</Text></View>
      </View>

      <View style={styles.tabContainer}>
        <View style={styles.tabWrapper}>
          <TouchableOpacity style={[styles.tab, tab === 'pending' && styles.tabActive]} onPress={() => setTab('pending')}>
            <Text style={[styles.tabText, tab === 'pending' && styles.tabTextActive]}>Pendientes</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, tab === 'confirmed' && styles.tabActive]} onPress={() => setTab('confirmed')}>
            <Text style={[styles.tabText, tab === 'confirmed' && styles.tabTextActive]}>Confirmadas</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.map((item, index) => (
          <TouchableOpacity key={index} style={[styles.appointmentCard, { borderLeftColor: item.status === 'confirmed' ? '#4CAF50' : '#F48FB1' }]} onPress={() => setDetail(docAppointments.indexOf(item))}>
            <View style={styles.appointmentRow}>
              <Avatar name={item.patient} size={44} />
              <View style={styles.appointmentInfo}>
                <View style={styles.appointmentHeader}>
                  <Text style={styles.appointmentPatient}>{item.patient}</Text>
                  <Badge label={item.status === 'confirmed' ? 'Confirmada' : 'Pendiente'} color={item.status === 'confirmed' ? 'green' : 'rose'} />
                </View>
                <Text style={styles.appointmentMeta}>Semana {item.week} • {item.age} años</Text>
                <View style={styles.appointmentDateTime}>
                  <Ionicons name="calendar-outline" size={11} color="#F48FB1" />
                  <Text style={styles.appointmentDateText}>{item.date}</Text>
                  <Ionicons name="time-outline" size={11} color="#F48FB1" />
                  <Text style={styles.appointmentDateText}>{item.time}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#C4A8B4" />
            </View>
          </TouchableOpacity>
        ))}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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

  bellButton: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  stats: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 12,
    marginVertical: 8,
  },

  statItem: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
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

  statValue: {
    fontSize: 24,
    fontWeight: '900',
  },

  statLabel: {
    fontSize: 10,
    color: GRAY,
    marginTop: 2,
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

  list: {
    paddingHorizontal: 24,
    paddingBottom: 80,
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
  },

  appointmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  appointmentInfo: {
    flex: 1,
  },

  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  appointmentPatient: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1023',
  },

  appointmentMeta: {
    fontSize: 12,
    color: GRAY,
    marginTop: 2,
  },

  appointmentDateTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },

  appointmentDateText: {
    fontSize: 12,
    color: GRAY,
  },

  // Detail view
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 12,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  detailTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_DARK,
  },

  detailContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 16,
  },

  detailCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 2,
  },

  detailPatient: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },

  detailPatientName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1023',
  },

  detailPatientMeta: {
    fontSize: 12,
    color: GRAY,
  },

  detailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },

  detailItemBox: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#FFF0F4',
    borderRadius: 12,
    padding: 12,
  },

  detailItemLabel: {
    fontSize: 12,
    color: GRAY,
  },

  detailItemValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1023',
    marginTop: 2,
  },

  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },

  actionBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  acceptBtn: {
    backgroundColor: '#4CAF50',
  },

  rejectBtn: {
    backgroundColor: '#FCE4EC',
  },

  actionBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  actionBtnTextReject: {
    color: ROSE,
    fontWeight: 'bold',
  },

  cancelButton: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(216,27,96,0.15)',
  },

  cancelText: {
    color: GRAY,
    fontWeight: '600',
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

  textArea: {
    backgroundColor: '#FFF0F4',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(216,27,96,0.15)',
    padding: 12,
    fontSize: 14,
    color: '#1A1023',
    minHeight: 80,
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