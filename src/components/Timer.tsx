import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatTimeRemaining } from '../utils/timeSlots';

interface TimerProps {
  timeRemainingMs: number;
}

export function Timer({ timeRemainingMs }: TimerProps) {
  const isUrgent = timeRemainingMs < 30_000;

  return (
    <View style={styles.container}>
      <Text style={[styles.text, isUrgent && styles.urgent]}>
        {formatTimeRemaining(timeRemainingMs)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  text: {
    fontSize: 36,
    fontFamily: 'Poppins_700Bold',
    fontVariant: ['tabular-nums'],
    color: '#FFFFFF',
  },
  urgent: {
    color: '#e63946',
  },
});
