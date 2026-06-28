import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { PRIMARY_DARK, SOFT_PINK, GRAY } from '../../utils/colors';

export default function Input({label, value, onChangeText, placeholder, secureTextEntry = false, leftIcon, rightIcon, style, ...props}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = secureTextEntry;
  const inputType = isPassword && showPassword ? false : secureTextEntry;

  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputWrapper}>
        {leftIcon && (
          <Ionicons
            name={leftIcon}
            size={18}
            color="#F48FB1"
            style={styles.leftIcon}
          />
        )}
        <TextInput
          style={[styles.input, leftIcon ? { paddingLeft: 36 } : {}]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          secureTextEntry={inputType}
          placeholderTextColor={GRAY}
          {...props}
        />
        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.rightIcon}
          >
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={18}
              color="#F48FB1"
            />
          </TouchableOpacity>
        )}
        {rightIcon && !isPassword && (
          <View style={styles.rightIcon}>{rightIcon}</View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: PRIMARY_DARK,
    marginBottom: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: SOFT_PINK,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(216,27,96,0.15)',
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14,
    color: '#1A1023',
  },
  leftIcon: {
    marginRight: 8,
  },
  rightIcon: {
    marginLeft: 8,
  },
});