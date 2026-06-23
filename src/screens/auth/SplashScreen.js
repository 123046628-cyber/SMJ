import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { theme } from '../../theme';
import type { NativeStackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export default function SplashScreen({ navigation }: Props) {
  return (
    <LinearGradient colors={['#FCE4EC', '#FFF5F7', '#FFF0F4']} style={styles.flex}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          {/* Illustration */}
          <View style={styles.iconCircle}>
            <Feather name="heart" size={64} color={theme.colors.primary} />
            <View style={styles.iconBadge}>
              <Feather name="activity" size={14} color={theme.colors.primary} />
            </View>
          </View>

          <View style={styles.textBlock}>
            <Text style={styles.title}>Salud Materna{'\n'}Juvenil</Text>
            <Text style={styles.subtitle}>
              Tu acompañante de salud durante el embarazo y la maternidad
            </Text>
          </View>

          <View style={styles.dots}>
            {[0, 1, 2].map(i => (
              <View key={i} style={[styles.dot,
                { width: i === 0 ? 24 : 8, backgroundColor: i === 0 ? theme.colors.primary : theme.colors.accent }
              ]} />
            ))}
          </View>
        </View>

        <View style={styles.bottom}>
          <TouchableOpacity
            style={styles.btn}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Login')}
          >
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.primaryDark]}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
              style={styles.btnGradient}
            >
              <Text style={styles.btnText}>Comenzar</Text>
            </LinearGradient>
          </TouchableOpacity>
          <Text style={styles.tagline}>Cuidamos tu salud con amor y tecnología</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safe: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 32 },
  iconCircle: {
    width: 160, height: 160, borderRadius: 80,
    backgroundColor: '#FCE4EC', alignItems: 'center', justifyContent: 'center',
    shadowColor: theme.colors.primary, shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2, shadowRadius: 32, elevation: 10,
  },
  iconBadge: {
    position: 'absolute', bottom: 10, right: 10,
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 6, elevation: 3,
  },
  textBlock: { alignItems: 'center', gap: 12, paddingHorizontal: 32 },
  title: {
    fontSize: 32, fontWeight: '900', textAlign: 'center',
    color: theme.colors.primaryDeep, lineHeight: 40,
  },
  subtitle: {
    fontSize: 14, textAlign: 'center', lineHeight: 22,
    color: theme.colors.mutedFg,
  },
  dots: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  dot: { height: 8, borderRadius: 4 },
  bottom: { paddingHorizontal: 32, paddingBottom: 24, gap: 12 },
  btn: {
    borderRadius: theme.radius.lg, overflow: 'hidden',
    ...theme.shadow.primary,
  },
  btnGradient: { paddingVertical: 18, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  tagline: { textAlign: 'center', fontSize: 12, color: theme.colors.mutedFg },
});