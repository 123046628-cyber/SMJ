import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const colorMap = {
  green: { bg: '#E8F5E9', text: '#2E7D32' },
  orange: { bg: '#FFF3E0', text: '#E65100' },
  rose: { bg: '#FCE4EC', text: '#880E4F' },
  blue: { bg: '#E3F2FD', text: '#1565C0' },
  gray: { bg: '#F5F5F5', text: '#616161' },
};

export default function Badge({ label, color = 'rose' }) {
  const stylesColor = colorMap[color] || colorMap.rose;
  return (
    <View style={[styles.badge, { backgroundColor: stylesColor.bg }]}>
      <Text style={[styles.text, { color: stylesColor.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 10,
    fontWeight: '600',
  },
});