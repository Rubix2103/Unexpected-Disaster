import type { AchievementDef } from '../types/chaos';

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_mistake',
    title: 'First Mistake',
    description: 'You trusted a button or form on UX.exe. Rookie error.',
    icon: '💥',
  },
  {
    id: 'trust_issues',
    title: 'Trust Issues',
    description: 'Clicked a decoy button that clearly had ulterior motives.',
    icon: '🕵️',
  },
  {
    id: 'captcha_victim',
    title: 'CAPTCHA Victim',
    description: 'Failed 3 CAPTCHA checks. Your humanity is under review.',
    icon: '🤖',
  },
  {
    id: 'commitment_issues',
    title: 'Commitment Issues',
    description: 'Abandoned and restarted a process or reset your chaos.',
    icon: '🏃',
  },
  {
    id: 'button_therapist',
    title: 'Button Therapist',
    description: 'Clicked buttons 25+ times trying to negotiate with the UI.',
    icon: '🛋️',
  },
  {
    id: 'long_way_around',
    title: 'The Long Way Around',
    description: 'Explored unnecessary pages and settings nobody asked you to visit.',
    icon: '🗺️',
  },
  {
    id: 'human_detected',
    title: 'Human Detected',
    description: 'Somehow convinced our CAPTCHA that you exist.',
    icon: '🧬',
  },
  {
    id: 'financially_responsible',
    title: 'Financially Responsible',
    description: 'Survived a ₹0.00 transaction with ₹999 of emotional fees.',
    icon: '💸',
  },
  {
    id: 'certified_existence',
    title: 'Certified Existence',
    description: 'Generated an official Certificate of Digital Existence.',
    icon: '📜',
  },
  {
    id: 'ui_survivor',
    title: 'UI Survivor',
    description: 'Completed the full UX.exe journey and downloaded the proof.',
    icon: '🏆',
  },
  {
    id: 'minimalist_survivor',
    title: 'Suspiciously Efficient',
    description: 'Completed the journey with remarkably few clicks. Are you a speedrunner?',
    icon: '⚡',
    secret: true,
  },
  {
    id: 'konami_master',
    title: '1986 Muscle Memory',
    description: 'Entered the Konami Code on a corporate compliance portal.',
    icon: '🎮',
    secret: true,
  },
  {
    id: 'useless_finder',
    title: 'Useless Finder',
    description: 'Found the tiny hidden button in the footer. Congratulations on nothing.',
    icon: '🔍',
    secret: true,
  },
  {
    id: 'persistent_clicker',
    title: 'Bro Is Not Giving Up',
    description: 'Clicked 30+ times in one session. Our sound engine is exhausted.',
    icon: '🖱️',
  },
  {
    id: 'button_hunter',
    title: 'Button Hunter',
    description: 'Successfully caught a button that clearly wanted nothing to do with you.',
    icon: '🎯',
  },
  {
    id: 'reflexively_confused',
    title: 'Reflexively Confused',
    description: "Attempted to react to an interface that couldn't make up its mind.",
    icon: '⚡',
  },
  {
    id: 'memory_not_found',
    title: 'Memory Not Found',
    description: 'Remembered a sequence despite an interface actively questioning your ability.',
    icon: '🧠',
  },
  {
    id: 'professional_time_waster',
    title: 'Professional Time Waster',
    description: 'Voluntarily waited for something that had no intention of finishing.',
    icon: '⏳',
  },
  {
    id: 'secret_agent',
    title: 'Secret Agent',
    description: 'Discovered a hidden mini-game in the Department of Unnecessary Entertainment.',
    icon: '🕶️',
    secret: true,
  },
  {
    id: 'unnecessary_entertainer',
    title: 'Unnecessary Entertainer',
    description: 'Played all four mini-games in the Department of Unnecessary Entertainment.',
    icon: '🎪',
  },
  {
    id: 'konami_survivor',
    title: 'Konami Survivor',
    description: 'Discovered the secret keyboard sequence that should not exist.',
    icon: '🕹️',
    secret: true,
  },
  {
    id: 'tour_survivor',
    title: 'Tour Survivor',
    description: 'Completed the Official UX.exe Disaster Tour.',
    icon: '🚌',
  },
  {
    id: 'certified_spectator',
    title: 'Certified Spectator',
    description: 'Completed the Guided Disaster Tour without skipping a single stage.',
    icon: '👀',
  },
];

export function getAchievementById(id: string): AchievementDef | undefined {
  return ACHIEVEMENTS.find((a) => a.id === id);
}
