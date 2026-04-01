import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SlotInfo } from '../types';

interface SlotCardProps {
  slot: SlotInfo;
  onPlay?: () => void;
  onReview?: () => void;
}

const SLOT_DISPLAY: Record<string, string> = {
  morning: '8h - 10h',
  noon: '12h - 14h',
  evening: '19h - 21h',
};

const STATUS_BG: Record<string, string> = {
  upcoming: '#383838',
  active: '#383838',
  answered_correct: '#4A7A2E',
  answered_wrong: '#B03A3A',
  missed: '#808080',
};

export function SlotCard({ slot, onPlay, onReview }: SlotCardProps) {
  const bgColor = STATUS_BG[slot.status] ?? '#383838';
  const isActive = slot.status === 'active' && !!onPlay;
  const isReviewable = !!onReview;

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: bgColor }]}
      onPress={isActive ? onPlay : isReviewable ? onReview : undefined}
      activeOpacity={isActive || isReviewable ? 0.7 : 1}
      disabled={!isActive && !isReviewable}
    >
      <Text style={styles.label}>{slot.label}</Text>
      <Text style={styles.hours}>{SLOT_DISPLAY[slot.type]}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  label: {
    fontSize: 20,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  hours: {
    fontSize: 16,
    fontFamily: 'Poppins_400Regular',
    color: '#FFFFFF',
  },
  reviewHint: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.6)',
    marginTop: 6,
  },
});
