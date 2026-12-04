import type { ChaosState, MiniGameId, MiniGameStats } from '../types/chaos';

export const STORAGE_KEY = 'ux_exe_chaos_state_v1';

export function createInitialMiniGameStats(): MiniGameStats {
  return {
    discoveredGames: ['catch-the-button'],
    playedGames: [],
    completedGames: [],
    bestReflexMs: null,
    highestMemoryLevel: 0,
    buttonCatchAttempts: 0,
    totalTimeWastedMs: 0,
  };
}

export function createInitialUserData() {
  return {
    username: '',
    fullName: '',
    email: '',
    age: '',
    dob: '1999-12-31',
    country: 'Earth',
    phoneCode: '+00',
    phone: '',
    occupation: '',
    reason: '',
    favoriteNumber: '42',
    confirmExist: false,
    paymentMethod: '',
  };
}

export function createInitialState(): ChaosState {
  return {
    frustration: 0,
    clicks: 0,
    failedAttempts: 0,
    captchaFailures: 0,
    completedStages: [],
    achievements: [],
    currentStage: 'home',
    chaosLevel: 1,
    userData: createInitialUserData(),
    certificateGenerated: false,
    certificateId: `UX-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Date.now().toString().slice(-4)}`,
    startedAt: Date.now(),
    completedAt: null,
    demoMode: false,
    escapeChaos: false,
    konamiUnlocked: false,
    secretChaosMode: false,
    settings: {
      muted: false,
      volume: 70,
      memeSounds: true,
      ambientChaos: false,
      soundMode: 'chaos',
      floatingMemesEnabled: true,
      reducedMotion: false,
      accessibilityMode: false,
      confusingMode: true,
      commonSenseDisabled: true,
      aggressiveButtons: true,
      existentialNotifications: false,
      internetTurnedOff: false,
    },
    visitedUnnecessaryPages: 0,
    thresholdsNotified: [],
    miniGameStats: createInitialMiniGameStats(),
  };
}

export function loadChaosState(): ChaosState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<ChaosState>;
    const base = createInitialState();
    const parsedMini = parsed.miniGameStats;
    return {
      ...base,
      ...parsed,
      userData: {
        ...base.userData,
        ...(parsed.userData || {}),
      },
      settings: {
        ...base.settings,
        ...(parsed.settings || {}),
      },
      completedStages: Array.isArray(parsed.completedStages) ? parsed.completedStages : [],
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
      thresholdsNotified: Array.isArray(parsed.thresholdsNotified) ? parsed.thresholdsNotified : [],
      miniGameStats: {
        ...base.miniGameStats,
        ...(parsedMini || {}),
        discoveredGames: Array.isArray(parsedMini?.discoveredGames)
          ? (Array.from(new Set(['catch-the-button', ...parsedMini.discoveredGames])) as MiniGameId[])
          : base.miniGameStats.discoveredGames,
        playedGames: Array.isArray(parsedMini?.playedGames) ? parsedMini.playedGames : [],
        completedGames: Array.isArray(parsedMini?.completedGames) ? parsedMini.completedGames : [],
      },
    };
  } catch {
    return createInitialState();
  }
}

export function saveChaosState(state: ChaosState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearChaosState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
