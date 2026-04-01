import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ActivityIndicator,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { getRandomQuestions } from '../services/bomb.service';
import { Answer } from '../types';

const INITIAL_TIME_MS = 60_000;
const TIME_BONUS_MS = 5_000;
const TIME_PENALTY_MS = 5_000;
const CORRECT_DISPLAY_MS = 400;
const WRONG_DISPLAY_MS = 1_500;

type Phase = 'loading' | 'playing' | 'feedback';
type Props = NativeStackScreenProps<any, 'Bomb'>;

export function BombScreen({ navigation }: Props) {
  const [questions, setQuestions] = useState<any[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [timeMs, setTimeMs] = useState(INITIAL_TIME_MS);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<Phase>('loading');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctIdx, setCorrectIdx] = useState<number | null>(null);
  const [lastCorrect, setLastCorrect] = useState(false);

  const timeMsRef = useRef(INITIAL_TIME_MS);
  const scoreRef = useRef(0);
  const startedAt = useRef(Date.now());
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const deadRef = useRef(false);

  useEffect(() => {
    load();
    return () => stopTimer();
  }, []);

  async function load() {
    const qs = await getRandomQuestions();
    setQuestions(qs);
    startedAt.current = Date.now();
    deadRef.current = false;
    startTimer();
    setPhase('playing');
  }

  function startTimer() {
    timerRef.current = setInterval(() => {
      timeMsRef.current -= 100;
      if (timeMsRef.current <= 0) {
        timeMsRef.current = 0;
        setTimeMs(0);
        stopTimer();
        endGame();
      } else {
        setTimeMs(timeMsRef.current);
      }
    }, 100);
  }

  function stopTimer() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  function endGame() {
    if (deadRef.current) return;
    deadRef.current = true;
    stopTimer();
    const timeSurvivedMs = Date.now() - startedAt.current;
    navigation.replace('BombResult', { score: scoreRef.current, timeSurvivedMs });
  }

  function handleAnswer(answerIndex: number) {
    if (phase !== 'playing') return;

    const q = questions[qIndex];
    const answers: Answer[] = q.answers;
    const cIdx = answers.find((a) => a.is_correct)?.index ?? -1;
    const isCorrect = answerIndex === cIdx;

    setSelectedIdx(answerIndex);
    setCorrectIdx(cIdx);
    setLastCorrect(isCorrect);
    setPhase('feedback');

    if (isCorrect) {
      scoreRef.current += 1;
      setScore(scoreRef.current);
      timeMsRef.current += TIME_BONUS_MS;
      setTimeMs(timeMsRef.current);
    } else {
      timeMsRef.current = Math.max(0, timeMsRef.current - TIME_PENALTY_MS);
      setTimeMs(timeMsRef.current);
    }

    const delay = isCorrect ? CORRECT_DISPLAY_MS : WRONG_DISPLAY_MS;
    const nextIndex = qIndex + 1;

    setTimeout(() => {
      if (deadRef.current) return;
      if (timeMsRef.current <= 0) {
        endGame();
        return;
      }
      if (nextIndex >= questions.length) {
        endGame();
        return;
      }
      setQIndex(nextIndex);
      setSelectedIdx(null);
      setCorrectIdx(null);
      setPhase('playing');
    }, delay);
  }

  if (phase === 'loading' || questions.length === 0) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#FF6B35" />
      </View>
    );
  }

  const q = questions[qIndex];
  const answers: Answer[] = q.answers;
  const timerRatio = Math.min(timeMsRef.current / INITIAL_TIME_MS, 1);
  const timerColor = timerRatio > 0.5 ? '#5DBB3F' : timerRatio > 0.25 ? '#F5A623' : '#E05252';

  return (
    <View style={styles.container}>
      <View style={styles.timerBarBg}>
        <View style={[styles.timerBarFill, { width: `${Math.max(timerRatio * 100, 0)}%`, backgroundColor: timerColor }]} />
      </View>

      <View style={styles.header}>
        <Text style={[styles.timerText, { color: timerColor }]}>
          {(timeMs / 1000).toFixed(1)}s
        </Text>
        <Text style={styles.scoreText}>✓ {score}</Text>
      </View>

      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{q.question_text}</Text>
      </View>

      <View style={styles.answersContainer}>
        {answers.map((answer) => {
          let bg = '#3A3A3A';
          if (phase === 'feedback') {
            if (answer.index === correctIdx) bg = '#4A7A2E';
            else if (answer.index === selectedIdx && !lastCorrect) bg = '#8B3A3A';
          }
          return (
            <TouchableOpacity
              key={answer.index}
              style={[styles.answerButton, { backgroundColor: bg }]}
              onPress={() => handleAnswer(answer.index)}
              disabled={phase !== 'playing'}
              activeOpacity={0.75}
            >
              <Text style={styles.answerText}>{answer.text}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    paddingTop: 60,
  },
  centered: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerBarBg: {
    height: 6,
    backgroundColor: '#3A3A3A',
    marginHorizontal: 20,
    borderRadius: 3,
    marginBottom: 20,
  },
  timerBarFill: {
    height: 6,
    borderRadius: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  timerText: {
    fontSize: 42,
    fontFamily: 'Poppins_700Bold',
  },
  scoreText: {
    fontSize: 24,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
  },
  questionContainer: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  questionText: {
    fontSize: 20,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 30,
  },
  answersContainer: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    gap: 10,
  },
  answerButton: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  answerText: {
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
  },
});
