export interface FrustrationLevelInfo {
  label: string;
  color: string;
  bgColor: string;
  shake: boolean;
}

export function getFrustrationLevel(score: number): FrustrationLevelInfo {
  if (score <= 10) {
    return {
      label: 'Optimistically confused',
      color: '#39FF14',
      bgColor: '#1a2e1a',
      shake: false,
    };
  }
  if (score <= 25) {
    return {
      label: 'Mildly inconvenienced',
      color: '#00FFFF',
      bgColor: '#132a2e',
      shake: false,
    };
  }
  if (score <= 40) {
    return {
      label: 'Questioning life decisions',
      color: '#FFFF00',
      bgColor: '#33300c',
      shake: false,
    };
  }
  if (score <= 60) {
    return {
      label: 'Trust issues detected',
      color: '#FF6A00',
      bgColor: '#331a08',
      shake: false,
    };
  }
  if (score <= 80) {
    return {
      label: 'Emotionally compromised',
      color: '#FF00A8',
      bgColor: '#360827',
      shake: true,
    };
  }
  if (score <= 99) {
    return {
      label: 'Critical frustration',
      color: '#FF0000',
      bgColor: '#3b0707',
      shake: true,
    };
  }
  return {
    label: 'Certified disaster',
    color: '#FF0000',
    bgColor: '#4a0000',
    shake: true,
  };
}

export const TAGLINES = [
  'User Experience Has Stopped Working.',
  'We value your frustration.',
  'Designed to inconvenience.',
  'Your experience is our problem.',
  'Making simple things unnecessarily difficult since today.',
  'The interface is working as intended. Unfortunately.',
  'You are the problem. Probably.',
  'Efficiency is forbidden.',
  'Why did you click that?',
];

export const ANNOUNCEMENTS = [
  'IMPORTANT: Nothing important is happening.',
  'System maintenance is scheduled for whenever we feel like it.',
  'You are visitor number 1. Probably.',
  'We have updated our privacy policy. Again. It is now 400 pages of Lorem Ipsum.',
  'Your mouse movements are being judged by 3 committees.',
  'NOTICE: Pressing Back may or may not advance you forward.',
  'Breaking: Our UX team has still not spoken to each other.',
];

export const FALSE_FEEDBACK_MESSAGES = [
  'Action successful.',
  'Actually, action failed.',
  'Your request was completed unsuccessfully.',
  'Success has been revoked.',
  'Task failed successfully. Please remain calm.',
  'We received your click and chose to ignore it.',
];

export const EXISTENTIAL_NOTIFICATIONS = [
  'Have you considered closing this tab? Yet here you are.',
  'Every button you click brings us closer to heat death.',
  'Fun fact: 17 designers approved this font combination.',
  'Your cursor hesitated. We noticed.',
  'Reminder: You are applying for a certificate you do not need.',
];

export function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}
