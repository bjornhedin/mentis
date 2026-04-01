import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface AnswerButtonProps {
  index: number;
  text: string;
  onPress: () => void;
  disabled: boolean;
  state: 'default' | 'selected' | 'correct' | 'wrong';
}

const LABELS = ['A', 'B', 'C', 'D'];

export function AnswerButton({ index, text, onPress, disabled, state }: AnswerButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, state === 'correct' && styles.correct, state === 'wrong' && styles.wrong]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={styles.label}>{LABELS[index]}</Text>
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#383838',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginVertical: 6,
  },
  correct: {
    backgroundColor: '#4A7A2E',
  },
  wrong: {
    backgroundColor: '#B03A3A',
  },
  label: {
    fontSize: 16,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
    marginRight: 16,
    width: 24,
  },
  text: {
    fontSize: 16,
    fontFamily: 'Poppins_400Regular',
    color: '#FFFFFF',
    flex: 1,
  },
});
