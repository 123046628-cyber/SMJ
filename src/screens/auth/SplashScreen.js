import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from '../../components/common/Icon';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import Button from '../../components/common/Button';
import StatusBarCustom from '../../components/common/StatusBarCustom';
import { Image } from 'react-native';

export default function SplashScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Image source={require('../../../assets/Logo.png')} style={{ width: 72, height: 72 }} />
          <View style={styles.iconBadgeHeart}>
            <Icon name="favorite" size={18} color={ROSE} />
          </View>
          <View style={styles.iconBadgeActivity}>
            <Icon name="fitness-center" size={14} color={ROSE} />
          </View>
        </View>
        <Text style={styles.title}>Salud Materna{'\n'}Juvenil</Text>
        <Text style={styles.subtitle}>
          Tu acompañante de salud durante el embarazo y la maternidad
        </Text>
        <View style={styles.pagination}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>
      <View style={styles.footer}>
        <Button title="Comenzar" onPress={() => navigation.navigate('Login')} />
        <Text style={styles.footerText}>Cuidamos tu salud con amor y tecnología</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PINK_BG,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FCE4EC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: ROSE,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.2,
    shadowRadius: 48,
    elevation: 8,
  },
  iconBadgeHeart: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  iconBadgeActivity: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: PRIMARY_DARK,
    textAlign: 'center',
    lineHeight: 40,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: GRAY,
    textAlign: 'center',
    marginBottom: 20,
  },
  pagination: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F48FB1',
  },
  dotActive: {
    width: 24,
    backgroundColor: ROSE,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 12,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
    color: GRAY,
  },
});