import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Question } from '../types';
import { calculatePoints } from '../utils/scoring';

type Props = NativeStackScreenProps<any, 'Result'>;

export function ResultScreen({ navigation, route }: Props) {
  const {
    question, selectedAnswer, isCorrect, responseTimeMs, abandoned,
    pointsEarned, streakCount, streakBonus, dailyBonus,
  } = route.params as {
    question: Question;
    selectedAnswer: number;
    isCorrect: boolean;
    responseTimeMs: number;
    abandoned?: boolean;
    pointsEarned?: number;
    streakCount?: number;
    streakBonus?: number;
    dailyBonus?: number;
  };

  const correctIndex = question.answers.findIndex((a) => a.is_correct);
  const timeSeconds = (responseTimeMs / 1000).toFixed(1);
  const totalPoints = pointsEarned ?? calculatePoints(isCorrect, responseTimeMs);

  // User's answer text (or abandon message)
  const userAnswerText = abandoned
    ? 'Abandon - application quittée'
    : question.answers[selectedAnswer]?.text ?? 'Erreur';

  return (
    <View style={styles.container}>
      {/* Banner */}
      <View style={[styles.banner, isCorrect ? styles.bannerCorrect : styles.bannerWrong]}>
        <Text style={styles.bannerText}>
          {isCorrect ? `+${totalPoints}` : abandoned ? 'ABANDON' : 'FAUX'}
        </Text>
        {!isCorrect && !abandoned && (
          <Text style={styles.penaltyText}>-100 pts</Text>
        )}
        {isCorrect && (streakBonus ?? 0) > 0 && (
          <Text style={styles.bonusText}>
            Serie de {streakCount} ! +{streakBonus}
          </Text>
        )}
        {isCorrect && (dailyBonus ?? 0) > 0 && (
          <Text style={styles.bonusText}>
            Journee parfaite ! +{dailyBonus}
          </Text>
        )}
      </View>

      {/* Details card */}
      <View style={styles.card}>
        <Text style={styles.questionText}>{question.question_text}</Text>

        <Text style={styles.label}>Ta réponse :</Text>
        <Text style={styles.answerText}>{userAnswerText}</Text>

        {(!isCorrect || abandoned) && (
          <>
            <Text style={styles.label}>Bonne réponse :</Text>
            <Text style={styles.answerText}>{question.answers[correctIndex].text}</Text>
          </>
        )}

        <View style={styles.divider} />

        <View style={styles.timeRow}>
          <Text style={styles.timeLabel}>Temps de réponse</Text>
          <Text style={styles.timeValue}>{timeSeconds}s</Text>
        </View>
      </View>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('Home')}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Retour à l'accueil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2B2B2B',
    paddingHorizontal: 24,
    paddingTop: 100,
  },
  banner: {
    borderRadius: 16,
    paddingVertical: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  bannerCorrect: {
    backgroundColor: '#4A7A2E',
  },
  bannerWrong: {
    backgroundColor: '#B03A3A',
  },
  bannerText: {
    fontSize: 48,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
  },
  bonusText: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: '#D4EDDA',
    marginTop: 4,
  },
  penaltyText: {
    fontSize: 20,
    fontFamily: 'Poppins_600SemiBold',
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#383838',
    borderRadius: 16,
    padding: 20,
  },
  questionText: {
    fontSize: 18,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
    marginBottom: 16,
    lineHeight: 26,
  },
  label: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
    marginTop: 8,
  },
  answerText: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#4A4A4A',
    marginVertical: 16,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeLabel: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
  },
  timeValue: {
    fontSize: 18,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
  },
  button: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
    marginHorizontal: 24,
  },
  buttonText: {
    color: '#1A1A1A',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
});
