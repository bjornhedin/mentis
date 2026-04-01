import * as Notifications from 'expo-notifications';
import { SchedulableTriggerInputTypes } from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SlotType } from '../types';
import { getTodayDateString } from '../utils/timeSlots';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestNotificationPermission(): Promise<boolean> {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  return finalStatus === 'granted';
}

const REMINDER_CONFIG: Record<SlotType, { hour: number; minute: number; label: string }> = {
  morning: { hour: 9, minute: 50, label: 'matin' },
  noon: { hour: 13, minute: 50, label: 'midi' },
  evening: { hour: 20, minute: 50, label: 'soir' },
};

async function scheduleOpeningNotifications(): Promise<void> {
  const openings = [
    { hour: 8, minute: 0, body: 'Le quiz du matin est disponible ! A toi de jouer !' },
    { hour: 12, minute: 0, body: 'Le quiz de midi est disponible ! A toi de jouer !' },
    { hour: 19, minute: 0, body: 'Le quiz du soir est disponible ! A toi de jouer !' },
  ];

  for (const notif of openings) {
    await Notifications.scheduleNotificationAsync({
      content: { title: 'Mentis', body: notif.body, sound: true },
      trigger: {
        type: SchedulableTriggerInputTypes.DAILY,
        hour: notif.hour,
        minute: notif.minute,
      },
    });
  }
}

// Called from HomeScreen after loading today's answers
export async function scheduleReminderNotifications(answeredSlots: Set<SlotType>): Promise<void> {
  const today = getTodayDateString();
  const storageKey = `reminder_ids_${today}`;

  // Cancel any previously scheduled reminders for today
  const existing = await AsyncStorage.getItem(storageKey);
  if (existing) {
    const ids: Record<string, string> = JSON.parse(existing);
    for (const id of Object.values(ids)) {
      await Notifications.cancelScheduledNotificationAsync(id).catch(() => {});
    }
  }

  const now = new Date();
  const ids: Record<string, string> = {};

  for (const [slot, config] of Object.entries(REMINDER_CONFIG) as [SlotType, typeof REMINDER_CONFIG[SlotType]][]) {
    if (answeredSlots.has(slot)) continue;

    const [year, month, day] = today.split('-').map(Number);
    const reminderDate = new Date(year, month - 1, day, config.hour, config.minute, 0, 0);

    if (reminderDate <= now) continue;

    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Mentis ⏰',
        body: `Plus que 10 min pour répondre à la question du ${config.label} ! Ne laisse pas passer ta chance.`,
        sound: true,
      },
      trigger: {
        type: SchedulableTriggerInputTypes.DATE,
        date: reminderDate,
      },
    });
    ids[slot] = id;
  }

  await AsyncStorage.setItem(storageKey, JSON.stringify(ids));
}

// Called from QuizScreen after the user submits an answer
export async function cancelReminderForSlot(slotType: SlotType): Promise<void> {
  const today = getTodayDateString();
  const storageKey = `reminder_ids_${today}`;
  const existing = await AsyncStorage.getItem(storageKey);
  if (!existing) return;

  const ids: Record<string, string> = JSON.parse(existing);
  if (ids[slotType]) {
    await Notifications.cancelScheduledNotificationAsync(ids[slotType]).catch(() => {});
    delete ids[slotType];
    await AsyncStorage.setItem(storageKey, JSON.stringify(ids));
  }
}

export async function initializeNotifications(): Promise<void> {
  const hasPermission = await requestNotificationPermission();
  if (!hasPermission) return;

  await Notifications.cancelAllScheduledNotificationsAsync();
  await scheduleOpeningNotifications();
  // Reminders are scheduled by HomeScreen once the answered state is known
}
