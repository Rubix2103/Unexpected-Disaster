import type { MiniGameId } from '../../types/chaos';

export interface MiniGameMeta {
  id: MiniGameId;
  title: string;
  description: string;
  instructions: string;
  achievementId: string;
  hint: string;
  icon: string;
}

export interface MiniGameProps {
  onExit: () => void;
}

export const MINI_GAME_REGISTRY: MiniGameMeta[] = [
  {
    id: 'catch-the-button',
    title: 'CATCH THE BUTTON',
    description: 'It is a simple task. Just click the button.',
    instructions: 'Click the elusive button inside the arena. It may dodge, rename itself, or pause to mock you.',
    achievementId: 'button_hunter',
    hint: 'Available directly in the Unnecessary Entertainment drawer.',
    icon: '🎯',
  },
  {
    id: 'reflex-test',
    title: 'THE IMPOSSIBLE REFLEX TEST',
    description: 'Click when the screen turns green. Easy.',
    instructions: 'Wait on red. Click ONLY when the screen genuinely turns green — beware fake flashes and lying text.',
    achievementId: 'reflexively_confused',
    hint: 'Try clicking the "Successful Failures" statistic card on the Home page 5 times.',
    icon: '⚡',
  },
  {
    id: 'memory-betrayal',
    title: 'MEMORY BETRAYAL',
    description: 'Remember the sequence. We promise not to change anything.',
    instructions: 'Watch the colored tiles light up and repeat the sequence. Ignore the interface questioning your sanity.',
    achievementId: 'memory_not_found',
    hint: '1986 called. Try entering the Konami Code (↑↑↓↓←→←→BA).',
    icon: '🧠',
  },
  {
    id: 'loading-simulator',
    title: 'THE INFINITE LOADING SIMULATOR',
    description: 'Experience the thrill of waiting for absolutely nothing.',
    instructions: 'Watch the progress bar do whatever it wants until FORCE COMPLETION becomes available.',
    achievementId: 'professional_time_waster',
    hint: 'Click the UX.exe copyright text in the footer 5 times.',
    icon: '⏳',
  },
];

export function getMiniGameMeta(id: MiniGameId): MiniGameMeta {
  return MINI_GAME_REGISTRY.find((g) => g.id === id) || MINI_GAME_REGISTRY[0];
}
