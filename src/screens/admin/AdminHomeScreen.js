import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import StatusBarCustom from '../../components/common/StatusBarCustom';

const stats = [
  { icon: 'people-outline', label: 'Pacientes', value: '1,284', change: '+12%', color: '#E3F2FD', accent: '#1565C0' },
  { icon: 'medkit-outline', label: 'Médicos', value: '48', change: '+3', color: '#E8F5E9', accent: '#2E7D32' },
  { icon: 'calendar-outline', label: 'Citas hoy', value: '67', change: '+8%', color: '#FCE4EC', accent: ROSE },
  { icon: 'document-text-outline', label: 'Artículos', value: '213', change: '+5', color: '#FFF9C4', accent: '#F57F17' },
];

const activities = [
  { text: 'Nueva solicitud de verificación: Dr. Pedro Lima', time: 'Hace 5 min', icon: 'checkmark-circle-outline' },
  { text: 'Cita #2891 completada — Dra. Rodríguez', time: 'Hace 20 min', icon: 'checkmark-outline' },
  { text: 'Usuario suspendido temporalmente', time: 'Hace 1h', icon: 'shield-outline' },
  { text: 'Artículo publicado: Semana 34 de embarazo', time: 'Hace 2h', icon: 'document-text-outline' },
];

export default function AdminHomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Panel Admin</Text>
          <Text style={styles.subtitle}>Resumen del sistema</Text>
        </View>
        <View style={styles.shieldIcon}>
          <Ionicons name="shield-outline" size={20} color="#fff" />
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.statsGrid}>
          {stats.map((s, i) => (
            <View key={i} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: s.color }]}>
                <Ionicons name={s.icon} size={22} color={s.accent} />
              </View>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
              <Text style={[styles.statChange, { color: s.accent }]}>{s.change} este mes</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Actividad reciente</Text>
        {activities.map((a, i) => (
          <View key={i} style={styles.activityItem}>
            <View style={styles.activityIcon}>
              <Ionicons name={a.icon} size={14} color={ROSE} />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>{a.text}</Text>
              <Text style={styles.activityTime}>{a.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1, 
    backgroundColor: PINK_BG 
},header:{ 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start', 
    paddingHorizontal: 24, 
    paddingVertical: 8 
},title: { 
    fontSize: 28, 
    fontWeight: '900', 
    color: PRIMARY_DARK 
}, subtitle: { 
    fontSize: 12, 
    color: GRAY, 
    marginTop: 2 
},shieldIcon: { 
    width: 44, 
    height: 44, 
    borderRadius: 16, 
    backgroundColor: ROSE, 
    justifyContent: 'center', 
    alignItems: 'center' 
},
  scrollContent: { 
    paddingHorizontal: 24, 
    paddingBottom: 80 
}, statsGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 12, 
    marginVertical: 16 
}, statCard: { 
    flex: 1, 
    minWidth: '45%', 
    backgroundColor: '#fff', 
    borderRadius: 16, 
    padding: 16, 
    shadowColor: ROSE, 
    shadowOffset: { 
        width: 0, 
        height: 4 
    }, shadowOpacity: 0.07, 
        shadowRadius: 16, 
        elevation: 2 
}, statIcon: { 
    width: 40,
    height: 40, 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 8 
}, statValue: { 
    fontSize: 24, 
    fontWeight: '900', 
    color: '#1A1023' 
}, statLabel: { 
    fontSize: 12, 
    color: GRAY, 
    marginTop: 2 
}, statChange: { 
    fontSize: 12, 
    fontWeight: '600', 
    marginTop: 4 
}, sectionTitle: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#1A1023', 
    marginVertical: 12 
}, activityItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    borderRadius: 16, 
    padding: 14, 
    marginBottom: 8, 
    shadowColor: ROSE, 
    shadowOffset: { 
        width: 0, 
        height: 2 }, 
    shadowOpacity: 0.06, 
    shadowRadius: 8, 
    elevation: 1 
}, activityIcon: { 
    width: 32, 
    height: 32, 
    borderRadius: 12, 
    backgroundColor: '#FFF0F4', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginRight: 12 
},activityContent: { 
    flex: 1 
}, activityText: { 
    fontSize: 12, 
    fontWeight: '500', 
    color: '#1A1023'
}, activityTime: { 
    fontSize: 10, 
    color: GRAY, 
    marginTop: 2 
},
});