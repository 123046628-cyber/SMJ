import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { AuthContext } from '../../context/AuthContext';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import StatusBarCustom from '../../components/common/StatusBarCustom';
import Avatar from '../../components/common/Avatar';

export default function PatientProfileScreen() {
  const { user, logout } = useContext(AuthContext);
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState('Español');

  const userName = user?.name || 'Usuario';

  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Mi perfil</Text>
        </View>

        <View style={styles.avatarCard}>
          <View style={styles.avatarWrapper}>
            <Avatar name={userName} size={80} />
            <TouchableOpacity style={styles.cameraButton}>
              <Ionicons name="camera-outline" size={14} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>{userName}</Text>
          <Text style={styles.userRole}>Paciente • Semana {user?.week || '24'}</Text>
        </View>

        <View style={styles.settingsGroup}>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.iconBox}>
              <Ionicons name="person-outline" size={18} color={ROSE} />
            </View>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Datos personales</Text>
              <Text style={styles.settingSub}>Editar información</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#C4A8B4" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.iconBox}>
              <Ionicons name="notifications-outline" size={18} color={ROSE} />
            </View>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Notificaciones</Text>
              <Text style={styles.settingSub}>Gestionar alertas</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#C4A8B4" />
          </TouchableOpacity>
        </View>

        <View style={styles.settingsGroup}>
          <View style={styles.settingItem}>
            <View style={styles.iconBox}>
              <Ionicons name="settings-outline" size={18} color={ROSE} />
            </View>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Modo oscuro</Text>
              <Text style={styles.settingSub}>Cambiar apariencia</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#E0E0E0', true: ROSE }}
              thumbColor="#fff"
            />
          </View>
          <View style={styles.settingItem}>
            <View style={styles.iconBox}>
              <Ionicons name="book-outline" size={18} color={ROSE} />
            </View>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Idioma</Text>
              <Text style={styles.settingSub}>{lang}</Text>
            </View>
            <View style={styles.langSelector}>
              <Text style={styles.langText}>{lang}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <View style={styles.iconBox}>
            <Ionicons name="log-out-outline" size={18} color={ROSE} />
          </View>
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PINK_BG,
  },

  scrollContent: {
    paddingBottom: 80,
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

  avatarCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 24,
    marginVertical: 16,
    alignItems: 'center',
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 2,
  },

  avatarWrapper: {
    position: 'relative',
  },

  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: ROSE,
    justifyContent: 'center',
    alignItems: 'center',
  },

  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1023',
    marginTop: 8,
  },

  userRole: {
    fontSize: 12,
    color: GRAY,
  },

  settingsGroup: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 24,
    marginVertical: 8,
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 2,
    overflow: 'hidden',
  },

  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(216,27,96,0.08)',
  },

  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#FFF0F4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  settingInfo: {
    flex: 1,
  },

  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1023',
  },

  settingSub: {
    fontSize: 12,
    color: GRAY,
  },

  langSelector: {
    backgroundColor: '#FFF0F4',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },

  langText: {
    fontSize: 12,
    fontWeight: '600',
    color: ROSE,
  },

  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 24,
    marginVertical: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 2,
  },

  logoutText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: ROSE,
    marginLeft: 12,
  },
});