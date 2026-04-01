import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { getFullQuestionResults, getOwnAnswer } from '../services/questionDetail.service';
import { supabase } from '../services/supabase';
import { PlayerQuestionResult, SlotType } from '../types';
import { SLOT_CONFIG } from '../utils/timeSlots';
import { getTodayDateString } from '../utils/timeSlots';

type Props = NativeStackScreenProps<any, 'QuestionDetail'>;

const SLOT_LABELS: Record<SlotType, string> = {
  morning: 'Matin',
  noon: 'Midi',
  evening: 'Soir',
};

const DAYS_FR = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const MONTHS_FR = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
];

function formatDateFR(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const dayName = DAYS_FR[date.getDay()];
  const monthName = MONTHS_FR[month - 1];
  return `${dayName} ${String(day).padStart(2, '0')} ${monthName} ${year}`;
}

function isSlotStillOpen(date: string, slotType: SlotType): boolean {
  const today = getTodayDateString();
  if (date !== today) return false;
  const slot = SLOT_CONFIG.find((s) => s.type === slotType);
  if (!slot) return false;
  return new Date().getHours() < slot.endHour;
}

function getSlotEndHour(slotType: SlotType): number {
  return SLOT_CONFIG.find((s) => s.type === slotType)?.endHour ?? 0;
}

export function QuestionDetailScreen({ route, navigation }: Props) {
  const { question_id, question_text, slot_type, date } = route.params as {
    question_id: string;
    question_text: string;
    slot_type: SlotType;
    date: string;
  };

  const slotOpen = isSlotStillOpen(date, slot_type);

  const [results, setResults] = useState<PlayerQuestionResult[]>([]);
  const [ownAnswer, setOwnAnswer] = useState<{ is_correct: boolean; points_earned: number; invalidated: boolean } | null>(null);
  const [ownUsername, setOwnUsername] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const [questionData] = await Promise.all([
      supabase.from('questions').select('answers, image_url').eq('id', question_id).single(),
    ]);

    const correct = questionData.data?.answers?.find((a: any) => a.is_correct);
    if (correct) setCorrectAnswer(correct.text);
    if (questionData.data?.image_url) setImageUrl(questionData.data.image_url);

    const own = await getOwnAnswer(user.id, question_id);
    setOwnAnswer(own);

    if (slotOpen) {
      // During slot: only show own result
      const { data: profile } = await supabase
        .from('users')
        .select('username')
        .eq('id', user.id)
        .single();
      setOwnUsername(profile?.username ?? '');
    } else {
      // After slot: full results with missing players
      const fullResults = await getFullQuestionResults(question_id);
      setResults(fullResults);
    }

    setLoading(false);
  }

  function renderItem({ item }: { item: PlayerQuestionResult }) {
    if (!item.answered) {
      return (
        <View style={styles.playerRowGrey}>
          <Text style={styles.playerName}>{item.username.toUpperCase()}</Text>

        </View>
      );
    }

    const isCorrect = item.is_correct && !item.invalidated;
    return (
      <View style={[styles.playerRow, { backgroundColor: isCorrect ? '#4A7A2E' : '#B03A3A' }]}>
        <Text style={styles.playerName}>{item.username.toUpperCase()}</Text>
        {isCorrect && <Text style={styles.playerPoints}>+{item.points_earned} pts</Text>}
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.meta}>
        {formatDateFR(date)} · {SLOT_LABELS[slot_type]}
      </Text>

      {imageUrl && (
        <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
      )}

      <Text style={styles.question}>{question_text}</Text>

      {correctAnswer && (
        <View style={styles.answerBadge}>
          <Text style={styles.answerLabel}>Bonne réponse</Text>
          <Text style={styles.answerText}>{correctAnswer}</Text>
        </View>
      )}

      <View style={styles.divider} />

      {slotOpen ? (
        // During slot: own result only
        <>
          <Text style={styles.sectionTitle}>Ta réponse</Text>
          {ownAnswer ? (
            <View style={[styles.playerRow, { backgroundColor: ownAnswer.is_correct && !ownAnswer.invalidated ? '#4A7A2E' : '#B03A3A' }]}>
              <Text style={styles.playerName}>{ownUsername.toUpperCase()}</Text>
              {ownAnswer.is_correct && !ownAnswer.invalidated && (
                <Text style={styles.playerPoints}>+{ownAnswer.points_earned} pts</Text>
              )}
            </View>
          ) : (
            <Text style={styles.empty}>Tu n'as pas répondu à cette question</Text>
          )}
          <Text style={styles.pendingNote}>
            Résultats complets disponibles à {getSlotEndHour(slot_type)}h
          </Text>
        </>
      ) : (
        // After slot: full results
        <>
          <Text style={styles.sectionTitle}>Résultats des joueurs</Text>
          <FlatList
            data={results}
            keyExtractor={(item) => item.user_id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <Text style={styles.empty}>Aucun joueur n'a répondu à cette question</Text>
            }
          />
        </>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Retour</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2B2B2B',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2B2B2B',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  meta: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: '#8A8A8A',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  question: {
    fontSize: 20,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
    lineHeight: 28,
    marginBottom: 24,
  },
  answerBadge: {
    backgroundColor: '#4A7A2E',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  answerLabel: {
    fontSize: 11,
    fontFamily: 'Poppins_600SemiBold',
    color: 'rgba(255,255,255,0.7)',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 2,
  },
  answerText: {
    fontSize: 15,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
  },
  divider: {
    height: 1,
    backgroundColor: '#3A3A3A',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: '#8A8A8A',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  list: {
    paddingBottom: 16,
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  playerRowGrey: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
    backgroundColor: '#4A4A4A',
  },
  playerName: {
    fontSize: 14,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
  },
  playerPoints: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
  },
  missedLabel: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.5)',
  },
  pendingNote: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
    textAlign: 'center',
    marginTop: 16,
  },
  empty: {
    textAlign: 'center',
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
    marginTop: 40,
    fontSize: 15,
  },
  button: {
    backgroundColor: '#383838',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 32,
    marginHorizontal: 24,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
});
