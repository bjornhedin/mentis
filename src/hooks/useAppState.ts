import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';

export function useAppState(onBackground: () => void) {
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState: AppStateStatus) => {
      if (
        appState.current === 'active' &&
        nextState.match(/inactive|background/)
      ) {
        onBackground();
      }
      appState.current = nextState;
    });

    return () => subscription.remove();
  }, [onBackground]);
}
