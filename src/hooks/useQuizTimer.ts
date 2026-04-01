import { useState, useEffect, useRef, useCallback } from 'react';
import { QUIZ_DURATION } from '../utils/scoring';

interface UseQuizTimerReturn {
  timeRemainingMs: number;
  isExpired: boolean;
  startTimer: () => void;
  stopTimer: () => void;
  getElapsedMs: () => number;
}

export function useQuizTimer(onExpire: () => void): UseQuizTimerReturn {
  const [timeRemainingMs, setTimeRemainingMs] = useState(QUIZ_DURATION);
  const [isExpired, setIsExpired] = useState(false);
  const startTimeRef = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    startTimeRef.current = Date.now();
    setTimeRemainingMs(QUIZ_DURATION);
    setIsExpired(false);

    intervalRef.current = setInterval(() => {
      if (!startTimeRef.current) return;
      const elapsed = Date.now() - startTimeRef.current;
      const remaining = QUIZ_DURATION - elapsed;

      if (remaining <= 0) {
        setTimeRemainingMs(0);
        setIsExpired(true);
        stopTimer();
        onExpire();
      } else {
        setTimeRemainingMs(remaining);
      }
    }, 100);
  }, [onExpire, stopTimer]);

  const getElapsedMs = useCallback(() => {
    if (!startTimeRef.current) return 0;
    return Date.now() - startTimeRef.current;
  }, []);

  useEffect(() => {
    return () => stopTimer();
  }, [stopTimer]);

  return { timeRemainingMs, isExpired, startTimer, stopTimer, getElapsedMs };
}
