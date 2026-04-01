import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, SectionList,
  ActivityIndicator, TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { supabase } from '../services/supabase';
import { getHistory } from '../services/history.service';
import { DayHistory, HistoryItem, SlotType } from '../types';

type Props = NativeStackScreenProps<any, 'History'>;

const SLOT_LABELS: Record<SlotType, string> = {
  morning: 'Matin',
  noon: 'Midi',
  evening: 'Soir',
};

const STATUS_COLORS: Record<string, string> = {
  correct: '#4A7A2E',
  wrong: '#B03A3A',
  unanswered: '#4A4A4A',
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

export function HistoryScreen({ navigation }: Props) {
  const [sections, setSections] = useState<{ title: string; data: HistoryItem[] }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const history = await getHistory(user.id);
    const formatted = history.map((day: DayHistory) => ({
      title: formatDateFR(day.date),
      data: day.items,
    }));
    setSections(formatted);
    setLoading(false);
  }

  function renderItem({ item }: { item: HistoryItem }) {
    return (
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={() => navigation.navigate('QuestionDetail', {
          question_id: item.question_id,
          question_text: item.question_text,
          slot_type: item.slot_type,
          date: item.date,
        })}
      >
        <View style={[styles.card, { backgroundColor: STATUS_COLORS[item.status] }]}>
          <Text style={styles.slotLabel}>{SLOT_LABELS[item.slot_type]}</Text>
          <Text style={styles.questionText} numberOfLines={2}>
            {item.question_text}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  function renderSectionHeader({ section }: { section: { title: string } }) {
    return (
      <Text style={styles.sectionHeader}>{section.title}</Text>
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
      <Text style={styles.title}>Historique</Text>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.question_id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        ListEmptyComponent={
          <Text style={styles.empty}>Aucune question pour l'instant</Text>
        }
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('Leaderboard')}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Retour au classement</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2B2B2B',
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2B2B2B',
  },
  title: {
    fontSize: 28,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  list: {
    paddingBottom: 16,
  },
  sectionHeader: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: '#8A8A8A',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginTop: 24,
    marginBottom: 10,
  },
  card: {
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  slotLabel: {
    fontSize: 11,
    fontFamily: 'Poppins_600SemiBold',
    color: 'rgba(255,255,255,0.7)',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  questionText: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
    lineHeight: 20,
  },
  empty: {
    textAlign: 'center',
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
    marginTop: 40,
    fontSize: 15,
  },
  button: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 32,
    marginHorizontal: 24,
  },
  buttonText: {
    color: '#1A1A1A',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
});
