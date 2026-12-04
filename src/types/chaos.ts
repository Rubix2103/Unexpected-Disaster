export type StageId =
  | 'home'
  | 'login'
  | 'verification'
  | 'application'
  | 'payment'
  | 'processing'
  | 'certificate'
  | 'settings';

export type ChaosSoundMode = 'normal' | 'chaos' | 'unhinged' | 'silent';

export type SoundEventId =
  | 'form-submit'
  | 'captcha-failure'
  | 'decoy-click'
  | 'achievement-unlocked'
  | 'popup-appear'
  | 'payment-success'
  | 'payment-failure'
  | 'processing-tick'
  | 'processing-complete'
  | 'certificate-generated'
  | 'frustration-25'
  | 'frustration-50'
  | 'frustration-75'
  | 'frustration-100'
  | 'click-normal'
  | 'click-5'
  | 'click-10'
  | 'vine-boom'
  | 'faaah'
  | 'record-scratch'
  | 'sad-trombone'
  | 'cash-register'
  | 'legendary'
  | 'escape'
  | 'test-sound';

export type MemeRarity = 'common' | 'uncommon' | 'rare' | 'legendary';

export type MemeAnimationStyle =
  | 'fly-across'
  | 'falling'
  | 'floating'
  | 'pop'
  | 'spin'
  | 'bounce'
  | 'mouse-follow'
  | 'shrink'
  | 'random-direction';

export interface FloatingMemeItem {
  id: string;
  label: string;
  subtext?: string;
  emoji?: string;
  stickerType?: 'bruh' | 'confused' | 'celebration' | 'skull' | 'crying' | 'shocked' | 'text';
  rarity: MemeRarity;
  animation: MemeAnimationStyle;
  color: string;
  bgColor: string;
  rotation: number;
  startX: number;
  startY: number;
  durationMs: number;
}

export interface UserData {
  username: string;
  fullName: string;
  email: string;
  age: string;
  dob: string;
  country: string;
  phoneCode: string;
  phone: string;
  occupation: string;
  reason: string;
  favoriteNumber: string;
  confirmExist: boolean;
  paymentMethod?: string;
}

export interface ChaosSettings {
  muted: boolean;
  volume: number;
  memeSounds: boolean;
  ambientChaos: boolean;
  soundMode: ChaosSoundMode;
  floatingMemesEnabled: boolean;
  reducedMotion: boolean;
  accessibilityMode: boolean;
  confusingMode: boolean;
  commonSenseDisabled: boolean;
  aggressiveButtons: boolean;
  existentialNotifications: boolean;
  internetTurnedOff: boolean;
}

export type MiniGameId =
  | 'catch-the-button'
  | 'reflex-test'
  | 'memory-betrayal'
  | 'loading-simulator';

export interface MiniGameStats {
  discoveredGames: MiniGameId[];
  playedGames: MiniGameId[];
  completedGames: MiniGameId[];
  bestReflexMs: number | null;
  highestMemoryLevel: number;
  buttonCatchAttempts: number;
  totalTimeWastedMs: number;
}

export interface ChaosState {
  frustration: number;
  clicks: number;
  failedAttempts: number;
  captchaFailures: number;
  completedStages: StageId[];
  achievements: string[];
  currentStage: StageId;
  chaosLevel: number;
  userData: UserData;
  certificateGenerated: boolean;
  certificateId: string;
  startedAt: number;
  completedAt: number | null;
  demoMode: boolean;
  escapeChaos: boolean;
  konamiUnlocked: boolean;
  secretChaosMode: boolean;
  settings: ChaosSettings;
  visitedUnnecessaryPages: number;
  thresholdsNotified: number[];
  miniGameStats: MiniGameStats;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  secret?: boolean;
}

export interface PopupButton {
  label: string;
  variant?: 'primary' | 'danger' | 'win98' | 'ghost';
  action: () => void;
}

export interface PopupData {
  id: string;
  title: string;
  message: string;
  style?: 'win98' | 'neon' | 'brutal';
  buttons: PopupButton[];
}

export interface ToastData {
  id: string;
  title?: string;
  message: string;
  type: 'info' | 'error' | 'success' | 'warning' | 'achievement';
}
