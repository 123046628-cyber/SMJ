import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatusBarCustom({ light = false }) {
  const color = light ? '#FFFFFF' : '#1A1023';
  return (
    <View style={styles.container}>
      <Text style={[styles.time, { color }]}></Text>
      <View style={styles.icons}>
        <View style={styles.signal}>
        </View>
        <View >
          <View/>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 4,
  },
  time: {
    fontSize: 14,
    fontWeight: '600',
  },
  icons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  signal: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
    marginRight: 4,
  },
  bar: {
    width: 3,
    borderRadius: 1,
  },
  battery: {
    width: 20,
    height: 10,
    borderRadius: 2,
    borderWidth: 1,
    padding: 2,
    justifyContent: 'center',
  },
  batteryFill: {
    width: '60%',
    height: '100%',
    borderRadius: 1,
  },
});