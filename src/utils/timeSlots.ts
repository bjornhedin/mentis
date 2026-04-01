import { SlotType, SlotInfo, SlotStatus } from '../types';

interface SlotConfig {
  type: SlotType;
  label: string;
  startHour: number;
  endHour: number;
}

export const SLOT_CONFIG: SlotConfig[] = [
  { type: 'morning', label: 'Matin', startHour: 8, endHour: 10 },
  { type: 'noon', label: 'Midi', startHour: 12, endHour: 14 },
  { type: 'evening', label: 'Soir', startHour: 19, endHour: 21 },
];

export function getCurrentSlotType(): SlotType | null {
  const now = new Date();
  const hour = now.getHours();

  for (const slot of SLOT_CONFIG) {
    if (hour >= slot.startHour && hour < slot.endHour) {
      return slot.type;
    }
  }
  return null;
}

export function getNextSlot(): SlotConfig | null {
  const now = new Date();
  const hour = now.getHours();

  for (const slot of SLOT_CONFIG) {
    if (hour < slot.startHour) {
      return slot;
    }
  }
  return null;
}

export function getTimeUntilNextSlot(): number | null {
  const nextSlot = getNextSlot();
  if (!nextSlot) return null;

  const now = new Date();
  const next = new Date();
  next.setHours(nextSlot.startHour, 0, 0, 0);

  return next.getTime() - now.getTime();
}

export function getTodayDateString(): string {
  return new Date().toLocaleDateString('fr-CA', { timeZone: 'Europe/Paris' });
}

export function buildSlotInfos(
  answeredSlots: Map<SlotType, boolean>
): SlotInfo[] {
  const currentSlot = getCurrentSlotType();
  const now = new Date();
  const hour = now.getHours();

  return SLOT_CONFIG.map((config) => {
    let status: SlotStatus;

    if (answeredSlots.has(config.type)) {
      const isCorrect = answeredSlots.get(config.type)!;
      status = isCorrect ? 'answered_correct' : 'answered_wrong';
    } else if (config.type === currentSlot) {
      status = 'active';
    } else if (hour >= config.endHour) {
      status = 'missed';
    } else {
      status = 'upcoming';
    }

    return { ...config, status };
  });
}

export function formatSlotLabel(type: SlotType): string {
  const slot = SLOT_CONFIG.find((s) => s.type === type);
  return slot?.label ?? type;
}

export function formatTimeRemaining(ms: number): string {
  if (ms <= 0) return '00:00';
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
