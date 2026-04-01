import { useState, useEffect } from 'react';
import { SlotType } from '../types';
import { getCurrentSlotType } from '../utils/timeSlots';

export function useCurrentSlot() {
  const [currentSlot, setCurrentSlot] = useState<SlotType | null>(getCurrentSlotType());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlot(getCurrentSlotType());
    }, 30_000); // check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return currentSlot;
}
