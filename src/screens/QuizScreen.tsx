import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, Alert, BackHandler } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { QuestionCard } from '../components/QuestionCard';
import { AnswerButton } from '../components/AnswerButton';
import { Timer } from '../components/Timer';
import { useQuizTimer } from '../hooks/useQuizTimer';
import { useAppState } from '../hooks/useAppState';
import { submitAnswer, submitAbandonedAnswer } from '../services/quiz.service';
import { cancelReminderForSlot } from '../services/notification.service';
import { supabase } from '../services/supabase';
import { Question } from '../types';

type Props = NativeStackScreenProps<any, 'Quiz'>;

export function QuizScreen({ navigation, route }: Props) {
  const question: Question = route.params?.question;
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [invalidated, setInvalidated] = useState(false);

  const handleExpire = useCallback(() => {
    if (submitted || invalidated) return;
    setInvalidated(true);

    const responseTimeMs = getElapsedMs();

    navigation.replace('Result', {
      question,
      selectedAnswer: -1,
      isCorrect: false,
      responseTimeMs,
      abandoned: true,
      pointsEarned: 0,
      streakCount: 0,
      streakBonus: 0,
      dailyBonus: 0,
    });

    (async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          await submitAbandonedAnswer(user.id, question.id, responseTimeMs);
        }
      } catch (e) {
        console.error('Failed to submit expired answer:', e);
      }
    })();
  }, [submitted, invalidated, question, getElapsedMs, navigation]);

  const { timeRemainingMs, startTimer, stopTimer, getElapsedMs } = useQuizTimer(handleExpire);

  // Invalidate on background
  const handleBackground = useCallback(() => {
    if (submitted || invalidated) return;
    setInvalidated(true);
    stopTimer();

    const responseTimeMs = getElapsedMs();

    // Navigate immediately
    navigation.replace('Result', {
      question,
      selectedAnswer: -1,
      isCorrect: false,
      responseTimeMs,
      abandoned: true,
      pointsEarned: 0,
      streakCount: 0,
      streakBonus: 0,
      dailyBonus: 0,
    });

    // Insert abandoned answer in background (fire and forget)
    (async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          await submitAbandonedAnswer(user.id, question.id, responseTimeMs);
        }
      } catch (e) {
        console.error('Failed to submit abandoned answer:', e);
      }
    })();
  }, [submitted, invalidated, question, stopTimer, getElapsedMs, navigation]);

  useAppState(handleBackground);

  // Start timer on mount
  useEffect(() => {
    startTimer();
  }, []);

  // Disable hardware back button during quiz
  useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => handler.remove();
  }, []);

  async function handleAnswer(index: number) {
    if (submitted || invalidated) return;

    setSelectedAnswer(index);
    setSubmitted(true);
    stopTimer();

    const isCorrect = question.answers[index].is_correct;
    const responseTimeMs = getElapsedMs();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    try {
      const result = await submitAnswer(user.id, question.id, index, isCorrect, responseTimeMs);
      cancelReminderForSlot(question.slot_type).catch(() => {});
      navigation.replace('Result', {
        question,
        selectedAnswer: index,
        isCorrect,
        responseTimeMs,
        pointsEarned: result.answer.points_earned,
        streakCount: result.streakCount,
        streakBonus: result.streakBonus,
        dailyBonus: result.dailyBonus,
      });
    } catch (error: any) {
      Alert.alert('Erreur', error.message ?? 'Impossible d\'enregistrer ta reponse.');
      navigation.replace('Result', {
        question,
        selectedAnswer: index,
        isCorrect,
        responseTimeMs,
        pointsEarned: 0,
        streakCount: 0,
        streakBonus: 0,
        dailyBonus: 0,
      });
    }
  }

  function getButtonState(index: number): 'default' | 'selected' | 'correct' | 'wrong' {
    if (!submitted) return 'default';
    if (question.answers[index].is_correct) return 'correct';
    if (index === selectedAnswer) return 'wrong';
    return 'default';
  }

  return (
    <View style={styles.container}>
      <Timer timeRemainingMs={timeRemainingMs} />
      <QuestionCard questionText={question.question_text} imageUrl={question.image_url} />
      <View style={styles.answers}>
        {question.answers.map((answer, index) => (
          <AnswerButton
            key={index}
            index={index}
            text={answer.text}
            onPress={() => handleAnswer(index)}
            disabled={submitted || invalidated}
            state={getButtonState(index)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2B2B2B',
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  answers: {
    marginTop: 16,
  },
});
