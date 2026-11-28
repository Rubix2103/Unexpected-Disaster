import type {
  FloatingMemeItem,
  MemeAnimationStyle,
  MemeRarity,
} from '../types/chaos';
import { pickRandom } from './chaosEngine';

export interface MemeTemplate {
  id: string;
  label: string;
  subtext?: string;
  emoji?: string;
  stickerType?: FloatingMemeItem['stickerType'];
  rarity: MemeRarity;
  animations: MemeAnimationStyle[];
  events: string[];
}

export const MEME_TEXT_STICKERS = [
  'BRUH',
  'WHY',
  'ERROR',
  'SKILL ISSUE',
  'BRO?',
  'WHAT',
  'NOPE',
  'TASK FAILED SUCCESSFULLY',
  '404: COMMON SENSE NOT FOUND',
  'IT WAS AT THIS MOMENT',
  'ABSOLUTELY UNNECESSARY',
  'CERTIFIED DISASTER',
  'L',
  'W',
  'SUS',
  'YOU THOUGHT',
];

export const MEME_REGISTRY: MemeTemplate[] = [
  {
    id: 'bruh',
    label: 'BRUH',
    subtext: 'That really just happened.',
    emoji: '🗿',
    stickerType: 'bruh',
    rarity: 'common',
    animations: ['fly-across', 'pop', 'bounce'],
    events: ['decoy-click', 'captcha-failure', 'excessive-click', 'random'],
  },
  {
    id: 'confused',
    label: 'Bro is not human enough.',
    subtext: 'CAPTCHA SUSPICION',
    emoji: '🤨',
    stickerType: 'confused',
    rarity: 'uncommon',
    animations: ['pop', 'floating', 'spin'],
    events: ['captcha-failure', 'random'],
  },
  {
    id: 'submission-failed',
    label: 'SUBMISSION SUCCESSFULLY FAILED.',
    subtext: 'Task failed successfully',
    emoji: '💀',
    stickerType: 'skull',
    rarity: 'uncommon',
    animations: ['fly-across', 'random-direction'],
    events: ['form-submit', 'random'],
  },
  {
    id: 'crying',
    label: 'Financially devastated.',
    subtext: '₹0.00 + Emotional Fees',
    emoji: '😭',
    stickerType: 'crying',
    rarity: 'uncommon',
    animations: ['falling', 'shrink'],
    events: ['payment-failure', 'random'],
  },
  {
    id: 'celebration',
    label: 'Absolute legend.',
    subtext: 'CERTIFIED SURVIVOR',
    emoji: '🎉',
    stickerType: 'celebration',
    rarity: 'rare',
    animations: ['bounce', 'pop', 'floating'],
    events: ['achievement-unlocked', 'certificate-generated', 'random'],
  },
  {
    id: 'shocked',
    label: 'THE INTERNET HAS ARRIVED.',
    subtext: 'LEGENDARY CHAOS EVENT',
    emoji: '⚡',
    stickerType: 'shocked',
    rarity: 'legendary',
    animations: ['pop', 'spin', 'fly-across'],
    events: ['legendary', 'frustration-100'],
  },
  {
    id: 'waiting',
    label: 'Still waiting?',
    subtext: 'Processing vibes...',
    emoji: '⏳',
    stickerType: 'confused',
    rarity: 'common',
    animations: ['floating', 'bounce'],
    events: ['processing-tick'],
  },
  {
    id: 'cta-hover',
    label: 'Do you really want this?',
    emoji: '👀',
    stickerType: 'text',
    rarity: 'common',
    animations: ['pop', 'mouse-follow'],
    events: ['cta-hover'],
  },
];

const CHAOTIC_COLORS = [
  { fg: '#111111', bg: '#39FF14' },
  { fg: '#FFFFFF', bg: '#FF00A8' },
  { fg: '#111111', bg: '#FFFF00' },
  { fg: '#111111', bg: '#00FFFF' },
  { fg: '#FFFFFF', bg: '#8A2BE2' },
  { fg: '#FFFFFF', bg: '#FF0000' },
];

export function createMemeInstance(
  eventOrId: string,
  overrides?: Partial<FloatingMemeItem>
): FloatingMemeItem {
  const matches = MEME_REGISTRY.filter(
    (m) => m.id === eventOrId || m.events.includes(eventOrId)
  );
  const template =
    matches.length > 0 ? pickRandom(matches) : pickRandom(MEME_REGISTRY);
  const palette = pickRandom(CHAOTIC_COLORS);

  const useTextSticker =
    eventOrId === 'random' && Math.random() < 0.45;

  return {
    id: `meme-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    label: useTextSticker ? pickRandom(MEME_TEXT_STICKERS) : template.label,
    subtext: useTextSticker ? undefined : template.subtext,
    emoji: useTextSticker ? undefined : template.emoji,
    stickerType: useTextSticker ? 'text' : template.stickerType,
    rarity: template.rarity,
    animation: pickRandom(template.animations),
    color: palette.fg,
    bgColor: palette.bg,
    rotation: Math.round((Math.random() - 0.5) * 18),
    startX: Math.round(12 + Math.random() * 68),
    startY: Math.round(14 + Math.random() * 62),
    durationMs: template.rarity === 'legendary' ? 3200 : 2400,
    ...overrides,
  };
}
