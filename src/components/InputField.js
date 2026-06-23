import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { theme } from '../theme';

interface Props {
  label: string;
  placeholder?: string;
  value: string;
  onChangeText: (v: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  icon?: string;
}

export default function InputField({
  label, placeholder, value, onChangeText,
  secureTextEntry, keyboardType = 'default', icon,
}: Props) {
  const [show, setShow] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrap}>
        {icon && (
          <Feather name={icon as any} size={16} color={theme.colors.accent}
            style={styles.icon} />
        )}
        <TextInput
          style={[styles.input, { paddingLeft: icon ? 40 : 16 }]}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.mutedFg}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry && !show}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setShow(s => !s)} style={styles.eyeBtn}>
            <Feather name={show ? 'eye-off' : 'eye'} size={16} color={theme.colors.accent} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 6 },
  label: {
    fontSize: 12, fontWeight: '700',
    color: theme.colors.primaryDeep,
  },
  inputWrap: {
    backgroundColor: theme.colors.inputBg,
    borderRadius: theme.radius.lg,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingRight: 16,
    fontSize: 14,
    color: theme.colors.foreground,
  },
  icon: { position: 'absolute', left: 14 },
  eyeBtn: { paddingHorizontal: 14, paddingVertical: 10 },
});