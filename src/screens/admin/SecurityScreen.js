import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { theme } from '../../theme';
import Avatar from '../../components/Avatar';
import Badge from '../../components/Badge';
import BottomSheet from '../../components/BottomSheet';
import PrimaryButton from '../../components/PrimaryButton';

type Status = 'active' | 'suspended' | 'restricted';

const initialUsers = [
  { name: 'Laura Martínez', role: 'Paciente', status: 'active' as Status, joined: '12 ene 2026' },
  { name: 'Dr. Hugo Pérez', role: 'Médico', status: 'active' as Status, joined: '3 mar 2026' },
  { name: 'Carmen Vidal', role: 'Paciente', status: 'suspended' as Status, joined: '20 feb 2026' },
  { name: 'Dra. Isabel Torres', role: 'Médico', status: 'active' as Status, joined: '8 abr 2026' },
  { name: 'Roberto Gómez', role: 'Paciente', status: 'restricted' as Status, joined: '1 may 2026' },
];

export default function SecurityScreen() {
  const [users, setUsers] = useState(initialUsers);
  const [confirm, setConfirm] = useState<{ idx: number; action: string } | null>(null);

  const apply = (idx: number, action: string) => {
    setUsers(u => u.map((user, i) => i === idx
      ? { ...user, status: (action === 'suspend' ? 'suspended' : action === 'restrict' ? 'restricted' : 'active') as Status }
      : user));
    setConfirm(null);
  };

  const actionLabel: Record<string, string> = {
    suspend: 'suspender la cuenta',
    restrict: 'restringir el chat',
    activate: 'activar la cuenta',
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Seguridad</Text>
        <Text style={styles.sub}>Gestión de usuarios</Text>
      </View>

      <FlatList
        data={users}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <View style={styles.userRow}>
              <Avatar name={item.name} size={44} />
              <View style={{ flex: 1 }}>
                <Text style={styles.userName}>{item.name}</Text>
                <Text style={styles.userMeta}>{item.role} · Desde {item.joined}</Text>
              </View>
              <Badge
                label={item.status === 'active' ? 'Activo' : item.status === 'suspended' ? 'Suspendido' : 'Restringido'}
                color={item.status === 'active' ? 'green' : item.status === 'suspended' ? 'rose' : 'orange'}
              />
            </View>
            <View style={styles.actionRow}>
              {item.status !== 'restricted' && (
                <TouchableOpacity style={styles.warnBtn}
                  onPress={() => setConfirm({ idx: index, action: 'restrict' })}>
                  <Text style={styles.warnText}>Restringir chat</Text>
                </TouchableOpacity>
              )}
              {item.status !== 'suspended' ? (
                <TouchableOpacity style={styles.dangerBtn}
                  onPress={() => setConfirm({ idx: index, action: 'suspend' })}>
                  <Text style={styles.dangerText}>Suspender</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={styles.safeBtn}
                  onPress={() => setConfirm({ idx: index, action: 'activate' })}>
                  <Text style={styles.safeText}>Activar</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      />

      <BottomSheet visible={confirm !== null} onClose={() => setConfirm(null)}>
        <View style={styles.confirmContent}>
          <View style={styles.alertIcon}>
            <Feather name="alert-circle" size={28} color={theme.colors.primary} />
          </View>
          <Text style={styles.confirmTitle}>¿Confirmar acción?</Text>
          <Text style={styles.confirmSub}>
            {confirm ? `Vas a ${actionLabel[confirm.action]} de este usuario.` : ''}
          </Text>
          <PrimaryButton label="Confirmar" onPress={() => confirm && apply(confirm.idx, confirm.action)} />
          <TouchableOpacity onPress={() => setConfirm(null)} style={{ alignItems: 'center', paddingVertical: 4 }}>
            <Text style={{ color: theme.colors.mutedFg, fontSize: 13, fontWeight: '600' }}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </BottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingHorizontal: 20, paddingTop: 8, marginBottom: 4 },
  title: { fontSize: 24, fontWeight: '900', color: theme.colors.primaryDeep },
  sub: { fontSize: 12, color: theme.colors.mutedFg },
  list: { paddingHorizontal: 20, gap: 12, paddingBottom: 40 },
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 16, gap: 12, ...theme.shadow.card },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  userName: { fontSize: 14, fontWeight: '700', color: theme.colors.foreground },
  userMeta: { fontSize: 11, color: theme.colors.mutedFg, marginTop: 2 },
  actionRow: { flexDirection: 'row', gap: 8 },
  warnBtn: {
    flex: 1, backgroundColor: '#FFF9C4', borderRadius: 12,
    paddingVertical: 10, alignItems: 'center',
  },
  warnText: { fontSize: 12, fontWeight: '700', color: '#F57F17' },
  dangerBtn: {
    flex: 1, backgroundColor: '#FCE4EC', borderRadius: 12,
    paddingVertical: 10, alignItems: 'center',
  },
  dangerText: { fontSize: 12, fontWeight: '700', color: theme.colors.primary },
  safeBtn: {
    flex: 1, backgroundColor: '#E8F5E9', borderRadius: 12,
    paddingVertical: 10, alignItems: 'center',
  },
  safeText: { fontSize: 12, fontWeight: '700', color: '#2E7D32' },
  confirmContent: { gap: 14, alignItems: 'center', paddingBottom: 8 },
  alertIcon: {
    width: 60, height: 60, borderRadius: 30,
    backgroundColor: '#FCE4EC', alignItems: 'center', justifyContent: 'center',
  },
  confirmTitle: { fontSize: 18, fontWeight: '800', color: theme.colors.foreground },
  confirmSub: { fontSize: 13, color: theme.colors.mutedFg, textAlign: 'center' },
});
