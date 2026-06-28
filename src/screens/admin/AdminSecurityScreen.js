import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import StatusBarCustom from '../../components/common/StatusBarCustom';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

const securityUsers = [
  { name: 'Laura Martínez', role: 'Paciente', status: 'active', joined: '12 ene 2026' },
  { name: 'Dr. Hugo Pérez', role: 'Médico', status: 'active', joined: '3 mar 2026' },
  { name: 'Carmen Vidal', role: 'Paciente', status: 'suspended', joined: '20 feb 2026' },
  { name: 'Dra. Isabel Torres', role: 'Médico', status: 'active', joined: '8 abr 2026' },
  { name: 'Roberto Gómez', role: 'Paciente', status: 'restricted', joined: '1 may 2026' },
];

export default function AdminSecurityScreen() {
  const [users, setUsers] = useState(securityUsers);
  const [confirm, setConfirm] = useState(null);

  const handle = (idx, action) => {
    setUsers(u => u.map((user, i) => i === idx
      ? { ...user, status: action === 'suspend' ? 'suspended' : action === 'restrict' ? 'restricted' : 'active' }
      : user));
    setConfirm(null);
  };

  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <View style={styles.header}>
        <Text style={styles.title}>Seguridad</Text>
        <Text style={styles.subtitle}>Gestión de usuarios</Text>
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {users.map((u, i) => (
          <View key={i} style={styles.card}>
            <View style={styles.cardHeader}>
              <Avatar name={u.name} size={44} />
              <View style={styles.cardInfo}>
                <Text style={styles.userName}>{u.name}</Text>
                <Text style={styles.userMeta}>{u.role} · Desde {u.joined}</Text>
              </View>
              <Badge
                label={u.status === 'active' ? 'Activo' : u.status === 'suspended' ? 'Suspendido' : 'Restringido'}
                color={u.status === 'active' ? 'green' : u.status === 'suspended' ? 'rose' : 'orange'}
              />
            </View>
            <View style={styles.actions}>
              {u.status !== 'restricted' && (
                <TouchableOpacity style={[styles.actionBtn, styles.restrictBtn]} onPress={() => setConfirm({ idx: i, action: 'restrict' })}>
                  <Text style={styles.restrictText}>Restringir chat</Text>
                </TouchableOpacity>
              )}
              {u.status !== 'suspended' ? (
                <TouchableOpacity style={[styles.actionBtn, styles.suspendBtn]} onPress={() => setConfirm({ idx: i, action: 'suspend' })}>
                  <Text style={styles.suspendText}>Suspender</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={[styles.actionBtn, styles.activateBtn]} onPress={() => setConfirm({ idx: i, action: 'activate' })}>
                  <Text style={styles.activateText}>Activar</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      {confirm && (
        <View style={styles.overlay}>
          <TouchableOpacity style={styles.overlayBg} onPress={() => setConfirm(null)} />
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.confirmIcon}>
              <Ionicons name="alert-circle-outline" size={28} color={ROSE} />
            </View>
            <Text style={styles.confirmTitle}>¿Confirmar acción?</Text>
            <Text style={styles.confirmDesc}>
              {confirm.action === 'suspend' ? 'El usuario no podrá acceder a la plataforma' :
               confirm.action === 'restrict' ? 'El usuario no podrá usar el chat' :
               'El usuario recuperará acceso completo'}
            </Text>
            <Button title="Confirmar" onPress={() => handle(confirm.idx, confirm.action)} />
            <TouchableOpacity onPress={() => setConfirm(null)} style={styles.closeSheet}>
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
    paddingBottom: 80,
    gap: 12,
  },

  card: {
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

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },

  cardInfo: {
    flex: 1,
  },

  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1023',
  },

  userMeta: {
    fontSize: 12,
    color: GRAY,
  },

  actions: {
    flexDirection: 'row',
    gap: 8,
  },

  actionBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },

  restrictBtn: {
    backgroundColor: '#FFF9C4',
  },

  suspendBtn: {
    backgroundColor: '#FCE4EC',
  },

  activateBtn: {
    backgroundColor: '#E8F5E9',
  },

  restrictText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F57F17',
  },

  suspendText: {
    fontSize: 12,
    fontWeight: '600',
    color: ROSE,
  },

  activateText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2E7D32',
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
    alignItems: 'center',
  },

  sheetHandle: {
    width: 48,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E0E0E0',
    alignSelf: 'center',
    marginBottom: 8,
  },

  confirmIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FCE4EC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  confirmTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1023',
  },

  confirmDesc: {
    fontSize: 14,
    color: GRAY,
    textAlign: 'center',
  },

  closeSheet: {
    paddingVertical: 8,
  },

  closeText: {
    fontSize: 14,
    fontWeight: '600',
    color: GRAY,
  },
});