import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { SlotCard } from '../components/SlotCard';
import { useCurrentSlot } from '../hooks/useCurrentSlot';
import { buildSlotInfos } from '../utils/timeSlots';
import {
  getTodayQuestions,
  getUserAnswersToday,
  getQuestionForSlot,
  hasUserAnsweredQuestion,
} from '../services/quiz.service';
import { getUsername, ensureUserProfile, signOut } from '../services/auth.service';
import { scheduleReminderNotifications } from '../services/notification.service';
import { supabase } from '../services/supabase';
import { hasPlayedBombToday } from '../services/bomb.service';
import { SlotType, SlotInfo } from '../types';

type Props = NativeStackScreenProps<any, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const currentSlot = useCurrentSlot();
  const [username, setUsernameState] = useState('');
  const [slots, setSlots] = useState<SlotInfo[]>(() => buildSlotInfos(new Map()));
  const [slotQuestions, setSlotQuestions] = useState<Map<SlotType, any>>(new Map());
  const [bombPlayedToday, setBombPlayedToday] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [currentSlot])
  );

  async function loadData() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      await ensureUserProfile(user);
      const name = await getUsername(user.id);
      setUsernameState(name ?? 'Joueur');

      // Slots: determine which ones have been answered + correct/wrong
      const answeredSlots = new Map<SlotType, boolean>();
      try {
        const todayAnswers = await getUserAnswersToday(user.id);
        const questions = await getTodayQuestions();
        const questionsMap = new Map<SlotType, any>();
        for (const q of questions) questionsMap.set(q.slot_type, q);
        setSlotQuestions(questionsMap);
        for (const answer of todayAnswers) {
          const q = questions.find((q) => q.id === answer.question_id);
          if (q) answeredSlots.set(q.slot_type, answer.is_correct);
        }
          scheduleReminderNotifications(new Set(answeredSlots.keys())).catch(() => {});
        const played = await hasPlayedBombToday(user.id);
        setBombPlayedToday(played);
      } catch {
        // If answers fail to load, just show all slots as unanswered
      }

      setSlots(buildSlotInfos(answeredSlots));
    } catch (error) {
      setSlots(buildSlotInfos(new Map()));
    }
  }

  async function handleReview(slotType: SlotType) {
    const question = slotQuestions.get(slotType);
    if (!question) return;
    navigation.navigate('QuestionDetail', {
      question_id: question.id,
      question_text: question.question_text,
      slot_type: question.slot_type,
      date: question.date,
    });
  }

  async function handlePlay() {
    if (!currentSlot) return;

    const question = await getQuestionForSlot(currentSlot);
    if (!question) return;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const already = await hasUserAnsweredQuestion(user.id, question.id);
    if (already) return;

    navigation.navigate('Quiz', { question });
  }

  async function handleLogout() {
    await signOut();
    navigation.replace('Auth');
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.greeting}>Bienvenue,</Text>
      <Text style={styles.username}>{username || 'Joueur'}.</Text>

      <View style={styles.slotsContainer}>
        {slots.map((slot) => (
          <SlotCard
            key={slot.type}
            slot={slot}
            onPlay={slot.status === 'active' ? handlePlay : undefined}
            onReview={
              (slot.status === 'answered_correct' || slot.status === 'answered_wrong' || slot.status === 'missed')
                ? () => handleReview(slot.type)
                : undefined
            }
          />
        ))}
      </View>

      <TouchableOpacity
        style={styles.leaderboardButton}
        onPress={() => navigation.navigate('Leaderboard')}
        activeOpacity={0.8}
      >
        <Text style={styles.leaderboardText}>Voir le classement</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.bombButton, bombPlayedToday && styles.bombButtonDone]}
        onPress={() => !bombPlayedToday && navigation.navigate('Bomb')}
        activeOpacity={bombPlayedToday ? 1 : 0.8}
      >
        <Text style={styles.bombText}>
          {bombPlayedToday ? '💣 Mode Bombe — Reviens demain' : '💣 Mode Bombe'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
        activeOpacity={0.8}
      >
        <Text style={styles.logoutText}>Se déconnecter</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2B2B2B',
  },
  content: {
    padding: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },
  greeting: {
    fontSize: 36,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
  },
  username: {
    fontSize: 20,
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
    marginBottom: 32,
  },
  slotsContainer: {
    marginBottom: 24,
  },
  leaderboardButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  leaderboardText: {
    color: '#1A1A1A',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
  bombButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  bombButtonDone: {
    backgroundColor: '#3A3A3A',
  },
  bombText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
  logoutButton: {
    backgroundColor: '#8B3A3A',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
});
