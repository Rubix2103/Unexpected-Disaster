import React, { createContext, useCallback, useEffect, useRef, useState } from 'react';
import type {
  ChaosSettings,
  ChaosState,
  FloatingMemeItem,
  MiniGameId,
  PopupData,
  SoundEventId,
  StageId,
  ToastData,
  UserData,
} from '../types/chaos';
import { getAchievementById } from '../utils/achievements';
import { EXISTENTIAL_NOTIFICATIONS, pickRandom } from '../utils/chaosEngine';
import { memeAudioManager } from '../utils/memeAudioManager';
import { createMemeInstance } from '../utils/memeRegistry';
import {
  clearChaosState,
  createInitialState,
  loadChaosState,
  saveChaosState,
} from '../utils/storage';

export type ChaosEventType =
  | 'form-submit'
  | 'captcha-failure'
  | 'decoy-click'
  | 'payment-success'
  | 'payment-failure'
  | 'processing-tick'
  | 'processing-complete'
  | 'certificate-generated'
  | 'frustration-100'
  | 'legendary'
  | 'cta-hover'
  | 'random-meme'
  | 'sound-combo';

export interface ChaosContextValue {
  state: ChaosState;
  popups: PopupData[];
  toasts: ToastData[];
  floatingMemes: FloatingMemeItem[];
  screenShake: boolean;
  demoPanelOpen: boolean;
  setDemoPanelOpen: React.Dispatch<React.SetStateAction<boolean>>;
  addFrustration: (amount: number, reason?: string) => void;
  setFrustration: (value: number) => void;
  registerClick: (isDecoy?: boolean) => void;
  registerFailure: (isCaptcha?: boolean) => void;
  unlockAchievement: (id: string) => void;
  completeStage: (stage: StageId) => void;
  setCurrentStage: (stage: StageId) => void;
  updateUserData: (partial: Partial<UserData>) => void;
  updateSettings: (partial: Partial<ChaosSettings>) => void;
  showPopup: (popup: Omit<PopupData, 'id'>, ignoreCooldown?: boolean) => void;
  dismissPopup: (id: string, increaseFrustration?: boolean) => void;
  closeAllPopups: () => void;
  showToast: (toast: Omit<ToastData, 'id'>) => void;
  dismissToast: (id: string) => void;
  spawnMeme: (eventOrId: string, overrides?: Partial<FloatingMemeItem>, force?: boolean) => void;
  playSound: (eventId: SoundEventId, force?: boolean) => void;
  triggerChaosEvent: (event: ChaosEventType, force?: boolean) => void;
  toggleEscapeChaos: () => void;
  toggleDemoMode: () => void;
  toggleSecretChaosMode: () => void;
  markCertificateGenerated: () => void;
  resetExperience: () => void;
  incrementUnnecessaryVisits: () => void;
  // Guided Disaster Tour
  tourOpen: boolean;
  tourStage: number;
  tourPaused: boolean;
  tourSkippedStages: number[];
  startTour: () => void;
  exitTour: () => void;
  pauseTour: () => void;
  resumeTour: () => void;
  goToTourStage: (index: number, markSkipped?: boolean) => void;
  restartTour: () => void;
  completeTour: () => void;
  // Hidden Mini-Games
  activeMiniGame: MiniGameId | null;
  openMiniGame: (id: MiniGameId, source?: 'secret' | 'panel' | 'footer') => void;
  closeMiniGame: () => void;
  discoverMiniGame: (id: MiniGameId, source?: 'secret' | 'panel' | 'footer') => void;
  recordMiniGamePlay: (id: MiniGameId) => void;
  recordMiniGameComplete: (
    id: MiniGameId,
    metrics?: {
      reflexMs?: number;
      memoryLevel?: number;
      buttonAttempts?: number;
      timeWastedMs?: number;
    }
  ) => void;
  addButtonCatchAttempt: () => void;
}

export const ChaosContext = createContext<ChaosContextValue | null>(null);

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export const ChaosProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ChaosState>(() => loadChaosState());
  const [popups, setPopups] = useState<PopupData[]>([]);
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const [floatingMemes, setFloatingMemes] = useState<FloatingMemeItem[]>([]);
  const [screenShake, setScreenShake] = useState(false);
  const [demoPanelOpen, setDemoPanelOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStage, setTourStage] = useState(0);
  const [tourPaused, setTourPaused] = useState(false);
  const [tourSkippedStages, setTourSkippedStages] = useState<number[]>([]);
  const [activeMiniGame, setActiveMiniGame] = useState<MiniGameId | null>(null);

  const lastPopupTimeRef = useRef<number>(0);
  const lastMemeTimeRef = useRef<number>(0);
  const konamiIndexRef = useRef<number>(0);
  const typedBufferRef = useRef<string>('');

  // Persist state to LocalStorage
  useEffect(() => {
    saveChaosState(state);
  }, [state]);

  // Sync audio preferences with MemeAudioManager
  useEffect(() => {
    memeAudioManager.configure({
      muted: state.settings.muted || state.escapeChaos,
      volume: state.settings.volume,
      memeSounds: state.settings.memeSounds,
      soundMode: state.settings.soundMode,
    });
  }, [
    state.settings.muted,
    state.settings.volume,
    state.settings.memeSounds,
    state.settings.soundMode,
    state.escapeChaos,
  ]);

  // Unlock Web Audio on first user interaction
  useEffect(() => {
    const unlock = () => {
      memeAudioManager.markInteracted();
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Apply body classes for accessibility / reduced motion / chaos mode
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle(
      'reduced-motion',
      state.settings.reducedMotion || state.escapeChaos
    );
    root.classList.toggle('accessibility-mode', state.settings.accessibilityMode);
    root.classList.toggle(
      'chaos-mode-active',
      (state.secretChaosMode || state.chaosLevel >= 3) && !state.escapeChaos
    );
  }, [
    state.settings.reducedMotion,
    state.settings.accessibilityMode,
    state.escapeChaos,
    state.secretChaosMode,
    state.chaosLevel,
  ]);

  const triggerShake = useCallback(() => {
    if (state.escapeChaos || state.settings.reducedMotion || state.settings.accessibilityMode) {
      return;
    }
    setScreenShake(true);
    setTimeout(() => setScreenShake(false), 450);
  }, [state.escapeChaos, state.settings.reducedMotion, state.settings.accessibilityMode]);

  const playSound = useCallback((eventId: SoundEventId, force = false) => {
    memeAudioManager.markInteracted();
    memeAudioManager.playSound(eventId, force);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((toast: Omit<ToastData, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const spawnMeme = useCallback(
    (eventOrId: string, overrides?: Partial<FloatingMemeItem>, force = false) => {
      if (
        state.escapeChaos ||
        !state.settings.floatingMemesEnabled ||
        state.settings.reducedMotion ||
        state.settings.accessibilityMode
      ) {
        return;
      }
      const now = Date.now();
      if (!force && now - lastMemeTimeRef.current < 450) {
        return;
      }
      lastMemeTimeRef.current = now;
      const meme = createMemeInstance(eventOrId, overrides);
      setFloatingMemes((prev) => [...prev.slice(-4), meme]);
      setTimeout(() => {
        setFloatingMemes((prev) => prev.filter((m) => m.id !== meme.id));
      }, meme.durationMs);
    },
    [
      state.escapeChaos,
      state.settings.floatingMemesEnabled,
      state.settings.reducedMotion,
      state.settings.accessibilityMode,
    ]
  );

  const dismissPopup = useCallback((id: string, increaseFrustration = false) => {
    setPopups((prev) => prev.filter((p) => p.id !== id));
    if (increaseFrustration) {
      setState((prev) => ({ ...prev, frustration: prev.frustration + 2 }));
    }
  }, []);

  const closeAllPopups = useCallback(() => {
    setPopups([]);
  }, []);

  const showPopup = useCallback(
    (popup: Omit<PopupData, 'id'>, ignoreCooldown = false) => {
      if (state.escapeChaos && !ignoreCooldown) return;
      const now = Date.now();
      const cooldown = state.demoMode ? 1200 : 4500;
      if (!ignoreCooldown && now - lastPopupTimeRef.current < cooldown) {
        return;
      }
      lastPopupTimeRef.current = now;
      if (ignoreCooldown || Math.random() < 0.55) {
        memeAudioManager.playSound('popup-appear');
      }
      const id = `popup-${now}-${Math.random().toString(36).slice(2, 6)}`;
      setPopups((prev) => {
        if (prev.length >= 2) return prev;
        return [...prev, { ...popup, id }];
      });
    },
    [state.escapeChaos, state.demoMode]
  );

  const unlockAchievement = useCallback(
    (id: string) => {
      const def = getAchievementById(id);
      if (!def) return;
      setState((prev) => {
        if (prev.achievements.includes(id)) return prev;
        memeAudioManager.playSound('achievement-unlocked');
        spawnMeme('achievement-unlocked');
        showToast({
          title: `Achievement Unlocked: ${def.icon} ${def.title}`,
          message: def.description,
          type: 'achievement',
        });
        return {
          ...prev,
          achievements: [...prev.achievements, id],
          chaosLevel: Math.min(5, prev.chaosLevel + (id === 'konami_master' ? 1 : 0)),
        };
      });
    },
    [showToast, spawnMeme]
  );

  const triggerChaosEvent = useCallback(
    (event: ChaosEventType, force = false) => {
      if (state.escapeChaos && !force) return;

      switch (event) {
        case 'form-submit':
          memeAudioManager.playSound('form-submit', force);
          spawnMeme('form-submit', undefined, true);
          triggerShake();
          showToast({
            title: 'Form Chaos',
            message: 'SUBMISSION SUCCESSFULLY FAILED.',
            type: 'warning',
          });
          break;

        case 'captcha-failure':
          memeAudioManager.playSound('captcha-failure', force);
          spawnMeme('captcha-failure', undefined, true);
          if (force || Math.random() < 0.55) triggerShake();
          break;

        case 'decoy-click':
          memeAudioManager.playSound('decoy-click', force);
          spawnMeme('decoy-click', undefined, true);
          showToast({
            title: 'Decoy Clicked',
            message: 'Congratulations. You clicked something completely unnecessary.',
            type: 'warning',
          });
          break;

        case 'payment-success':
          memeAudioManager.playSound('payment-success', force);
          spawnMeme('celebration', { label: 'PAID ₹0.00!', subtext: 'Financially Responsible' }, true);
          break;

        case 'payment-failure':
          memeAudioManager.playSound('payment-failure', force);
          spawnMeme('payment-failure', undefined, true);
          triggerShake();
          showToast({
            title: 'Payment Declined',
            message: 'Financially devastated. Even ₹0.00 was too much.',
            type: 'error',
          });
          break;

        case 'processing-tick':
          if (Math.random() < 0.45 || force) {
            memeAudioManager.playSound('processing-tick', force);
            spawnMeme('processing-tick', undefined, force);
          }
          break;

        case 'processing-complete':
          memeAudioManager.playSound('processing-complete', force);
          break;

        case 'certificate-generated':
          memeAudioManager.playSound('certificate-generated', force);
          spawnMeme('celebration', undefined, true);
          setTimeout(() => spawnMeme('celebration', { startX: 68, startY: 22 }, true), 250);
          break;

        case 'frustration-100':
          memeAudioManager.playSound('frustration-100', true);
          triggerShake();
          spawnMeme('shocked', { label: 'FINAL BOSS OF BAD UX', rarity: 'legendary' }, true);
          setTimeout(() => spawnMeme('bruh', { startX: 15, startY: 20 }, true), 180);
          setTimeout(() => spawnMeme('skull', { startX: 72, startY: 60 }, true), 340);
          showPopup(
            {
              title: 'CERTIFIED DISASTER // FRUSTRATION 100',
              message: 'YOU HAVE REACHED THE FINAL BOSS OF BAD UX.',
              style: 'brutal',
              buttons: [{ label: 'I accept my crown', variant: 'primary', action: () => {} }],
            },
            true
          );
          break;

        case 'legendary':
          memeAudioManager.playSound('legendary', true);
          triggerShake();
          showToast({
            title: 'LEGENDARY EVENT',
            message: 'THE INTERNET HAS ARRIVED.',
            type: 'achievement',
          });
          ['shocked', 'bruh', 'celebration', 'confused', 'crying'].forEach((id, idx) => {
            setTimeout(() => {
              spawnMeme(id, { rarity: 'legendary' }, true);
            }, idx * 140);
          });
          break;

        case 'cta-hover':
          if (Math.random() < 0.35 || force) {
            spawnMeme('cta-hover', undefined, force);
          }
          break;

        case 'random-meme':
          spawnMeme('random', undefined, true);
          if (Math.random() < 0.6 || force) {
            memeAudioManager.playSound('vine-boom', force);
          }
          break;

        case 'sound-combo':
          memeAudioManager.playSound('faaah', true);
          spawnMeme('form-submit', undefined, true);
          triggerShake();
          setTimeout(() => {
            memeAudioManager.playSound('record-scratch', true);
            showToast({
              title: 'COMBO EXECUTED',
              message: 'Dramatic Sound → Flying Meme → Screen Shake → Confusion.',
              type: 'warning',
            });
          }, 420);
          break;
      }
    },
    [state.escapeChaos, spawnMeme, triggerShake, showToast, showPopup]
  );

  const checkFrustrationThresholds = useCallback(
    (nextScore: number, notified: number[]): number[] => {
      const newlyNotified = [...notified];
      if (nextScore >= 25 && !newlyNotified.includes(25)) {
        newlyNotified.push(25);
        memeAudioManager.playSound('frustration-25');
        showPopup(
          {
            title: 'System Notice // Frustration Detected',
            message: 'Your frustration has been noticed. Our committee is thrilled.',
            style: 'win98',
            buttons: [
              {
                label: 'Stop noticing me',
                variant: 'win98',
                action: () => {},
              },
            ],
          },
          true
        );
      }
      if (nextScore >= 50 && !newlyNotified.includes(50)) {
        newlyNotified.push(50);
        memeAudioManager.playSound('frustration-50');
        showToast({
          title: 'Chaos Level Escalated',
          message: '50 Frustration reached! The interface is now slightly more unhelpful.',
          type: 'warning',
        });
      }
      if (nextScore >= 75 && !newlyNotified.includes(75)) {
        newlyNotified.push(75);
        memeAudioManager.playSound('frustration-75');
        spawnMeme('bruh', undefined, true);
        showToast({
          title: 'Deception Protocol Active',
          message: '75 Frustration! Buttons may now have trust issues.',
          type: 'error',
        });
      }
      if (nextScore >= 100 && !newlyNotified.includes(100)) {
        newlyNotified.push(100);
        setTimeout(() => triggerChaosEvent('frustration-100', true), 60);
      }
      return newlyNotified;
    },
    [showPopup, showToast, spawnMeme, triggerChaosEvent]
  );

  const addFrustration = useCallback(
    (amount: number, reason?: string) => {
      setState((prev) => {
        if (prev.escapeChaos && amount > 0) return prev;
        const nextScore = Math.max(0, prev.frustration + amount);
        const nextChaosLevel =
          nextScore >= 75 ? 4 : nextScore >= 50 ? 3 : nextScore >= 25 ? 2 : 1;
        const nextNotified = checkFrustrationThresholds(
          nextScore,
          prev.thresholdsNotified
        );
        if (reason && amount >= 4) {
          showToast({ message: `${reason} (+${amount} frustration)`, type: 'warning' });
        }
        return {
          ...prev,
          frustration: nextScore,
          chaosLevel: Math.max(prev.chaosLevel, nextChaosLevel),
          thresholdsNotified: nextNotified,
        };
      });
    },
    [checkFrustrationThresholds, showToast]
  );

  const setFrustration = useCallback(
    (value: number) => {
      const clamped = Math.max(0, Math.min(200, value));
      setState((prev) => {
        const nextNotified = checkFrustrationThresholds(
          clamped,
          prev.thresholdsNotified
        );
        return {
          ...prev,
          frustration: clamped,
          chaosLevel: clamped >= 75 ? 4 : clamped >= 50 ? 3 : clamped >= 25 ? 2 : 1,
          thresholdsNotified: nextNotified,
        };
      });
    },
    [checkFrustrationThresholds]
  );

  const registerClick = useCallback(
    (isDecoy = false) => {
      memeAudioManager.markInteracted();
      setState((prev) => {
        const nextClicks = prev.clicks + 1;

        if (isDecoy) {
          setTimeout(() => triggerChaosEvent('decoy-click'), 10);
          if (!prev.achievements.includes('trust_issues')) {
            setTimeout(() => unlockAchievement('trust_issues'), 80);
          }
        } else if (nextClicks === 10) {
          memeAudioManager.playSound('click-10');
        } else if (nextClicks >= 5 && nextClicks < 20) {
          memeAudioManager.playSound('click-5');
        } else if (nextClicks < 25) {
          memeAudioManager.playSound('click-normal');
        } else if (nextClicks % 5 === 0) {
          memeAudioManager.playSound('click-10');
        }

        if (nextClicks === 20) {
          setTimeout(() => {
            showToast({ message: 'Bro is not giving up.', type: 'info' });
            spawnMeme('bruh', { label: 'Bro is not giving up.' }, true);
          }, 20);
        }
        if (nextClicks >= 25 && !prev.achievements.includes('button_therapist')) {
          setTimeout(() => unlockAchievement('button_therapist'), 50);
        }
        if (nextClicks >= 30 && !prev.achievements.includes('persistent_clicker')) {
          setTimeout(() => unlockAchievement('persistent_clicker'), 90);
        }

        return { ...prev, clicks: nextClicks };
      });
    },
    [unlockAchievement, triggerChaosEvent, showToast, spawnMeme]
  );

  const registerFailure = useCallback(
    (isCaptcha = false) => {
      if (isCaptcha) {
        triggerChaosEvent('captcha-failure');
      } else {
        memeAudioManager.playSound('record-scratch');
      }
      setState((prev) => {
        const nextFailed = prev.failedAttempts + 1;
        const nextCaptchaFailed = isCaptcha
          ? prev.captchaFailures + 1
          : prev.captchaFailures;
        if (nextFailed >= 1 && !prev.achievements.includes('first_mistake')) {
          setTimeout(() => unlockAchievement('first_mistake'), 50);
        }
        if (nextCaptchaFailed >= 3 && !prev.achievements.includes('captcha_victim')) {
          setTimeout(() => unlockAchievement('captcha_victim'), 50);
        }
        return {
          ...prev,
          failedAttempts: nextFailed,
          captchaFailures: nextCaptchaFailed,
        };
      });
    },
    [unlockAchievement, triggerChaosEvent]
  );

  const completeStage = useCallback((stage: StageId) => {
    setState((prev) => {
      if (prev.completedStages.includes(stage)) return prev;
      return {
        ...prev,
        completedStages: [...prev.completedStages, stage],
      };
    });
  }, []);

  const setCurrentStage = useCallback((stage: StageId) => {
    setState((prev) => ({ ...prev, currentStage: stage }));
  }, []);

  const updateUserData = useCallback((partial: Partial<UserData>) => {
    setState((prev) => ({
      ...prev,
      userData: { ...prev.userData, ...partial },
    }));
  }, []);

  const updateSettings = useCallback((partial: Partial<ChaosSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  }, []);

  const toggleEscapeChaos = useCallback(() => {
    memeAudioManager.stopAll();
    memeAudioManager.playSound('escape', true);
    setPopups([]);
    setFloatingMemes([]);
    setScreenShake(false);
    setState((prev) => {
      const next = !prev.escapeChaos;
      showToast({
        title: next ? 'ESCAPE CHAOS ENABLED' : 'Chaos Resumed',
        message: next
          ? 'Audio silenced, memes cleared, moving buttons frozen.'
          : 'You voluntarily returned to the disaster.',
        type: next ? 'success' : 'warning',
      });
      return { ...prev, escapeChaos: next };
    });
  }, [showToast]);

  const toggleDemoMode = useCallback(() => {
    setState((prev) => {
      const next = !prev.demoMode;
      showToast({
        title: next ? 'DEMO MODE ACTIVE' : 'Demo Mode Disabled',
        message: next
          ? 'Reduced randomness & judge shortcuts enabled.'
          : 'Full unpredictable chaos restored.',
        type: 'info',
      });
      return { ...prev, demoMode: next };
    });
  }, [showToast]);

  const toggleSecretChaosMode = useCallback(() => {
    setState((prev) => {
      const next = !prev.secretChaosMode;
      showToast({
        title: next ? 'OVERDRIVE CHAOS MODE' : 'Chaos Cooled Down',
        message: next
          ? 'All 17 designers are now shouting at once.'
          : 'Returning to standard corporate dysfunction.',
        type: next ? 'error' : 'info',
      });
      return { ...prev, secretChaosMode: next };
    });
  }, [showToast]);

  const markCertificateGenerated = useCallback(() => {
    triggerChaosEvent('certificate-generated');
    setState((prev) => {
      const next: ChaosState = {
        ...prev,
        certificateGenerated: true,
        completedAt: prev.completedAt || Date.now(),
      };
      if (prev.clicks <= 18 && !prev.achievements.includes('minimalist_survivor')) {
        setTimeout(() => unlockAchievement('minimalist_survivor'), 400);
      }
      return next;
    });
    unlockAchievement('certified_existence');
  }, [unlockAchievement, triggerChaosEvent]);

  const resetExperience = useCallback(() => {
    const hadProgress = state.clicks >= 3 && !state.certificateGenerated;
    clearChaosState();
    memeAudioManager.stopAll();
    const fresh = createInitialState();
    if (hadProgress) {
      fresh.achievements = ['commitment_issues'];
    }
    setState(fresh);
    setPopups([]);
    setToasts([]);
    setFloatingMemes([]);
    setScreenShake(false);
    showToast({
      title: 'Experience Reset',
      message: hadProgress
        ? 'All suffering erased. (Unlocked: Commitment Issues!)'
        : 'All your suffering has been erased. Welcome back to square one.',
      type: 'info',
    });
  }, [showToast, state.clicks, state.certificateGenerated]);

  const incrementUnnecessaryVisits = useCallback(() => {
    setState((prev) => {
      const next = prev.visitedUnnecessaryPages + 1;
      if (next >= 3 && !prev.achievements.includes('long_way_around')) {
        setTimeout(() => unlockAchievement('long_way_around'), 50);
      }
      return { ...prev, visitedUnnecessaryPages: next };
    });
  }, [unlockAchievement]);

  // --- Guided Disaster Tour Controls ---
  const startTour = useCallback(() => {
    setTourStage(0);
    setTourPaused(false);
    setTourSkippedStages([]);
    setTourOpen(true);
    playSound('popup-appear', true);
  }, [playSound]);

  const exitTour = useCallback(() => {
    setTourOpen(false);
    setTourPaused(false);
  }, []);

  const pauseTour = useCallback(() => setTourPaused(true), []);
  const resumeTour = useCallback(() => setTourPaused(false), []);

  const goToTourStage = useCallback(
    (index: number, markSkipped = false) => {
      const clamped = Math.max(0, Math.min(6, index));
      if (markSkipped) {
        setTourSkippedStages((prev) => (prev.includes(tourStage) ? prev : [...prev, tourStage]));
      }
      setTourStage(clamped);
      setTourPaused(false);
    },
    [tourStage]
  );

  const restartTour = useCallback(() => {
    setTourStage(0);
    setTourPaused(false);
    setTourSkippedStages([]);
    setTourOpen(true);
    playSound('popup-appear', true);
  }, [playSound]);

  const completeTour = useCallback(() => {
    unlockAchievement('tour_survivor');
    if (tourSkippedStages.length === 0) {
      unlockAchievement('certified_spectator');
    }
    playSound('achievement-unlocked', true);
  }, [tourSkippedStages.length, unlockAchievement, playSound]);

  // --- Hidden Mini-Games Controls ---
  const discoverMiniGame = useCallback(
    (id: MiniGameId, source: 'secret' | 'panel' | 'footer' = 'secret') => {
      setState((prev) => {
        const already = prev.miniGameStats.discoveredGames.includes(id);
        if (already) return prev;
        return {
          ...prev,
          miniGameStats: {
            ...prev.miniGameStats,
            discoveredGames: [...prev.miniGameStats.discoveredGames, id],
          },
        };
      });
      if (source === 'secret') {
        unlockAchievement('secret_agent');
      }
    },
    [unlockAchievement]
  );

  const openMiniGame = useCallback(
    (id: MiniGameId, source: 'secret' | 'panel' | 'footer' = 'footer') => {
      discoverMiniGame(id, source);
      setActiveMiniGame(id);
      playSound('popup-appear', true);
    },
    [discoverMiniGame, playSound]
  );

  const closeMiniGame = useCallback(() => {
    setActiveMiniGame(null);
  }, []);

  const recordMiniGamePlay = useCallback(
    (id: MiniGameId) => {
      setState((prev) => {
        const played = prev.miniGameStats.playedGames.includes(id)
          ? prev.miniGameStats.playedGames
          : [...prev.miniGameStats.playedGames, id];
        const discovered = prev.miniGameStats.discoveredGames.includes(id)
          ? prev.miniGameStats.discoveredGames
          : [...prev.miniGameStats.discoveredGames, id];
        if (played.length >= 4 && !prev.achievements.includes('unnecessary_entertainer')) {
          setTimeout(() => unlockAchievement('unnecessary_entertainer'), 100);
        }
        return {
          ...prev,
          miniGameStats: {
            ...prev.miniGameStats,
            discoveredGames: discovered,
            playedGames: played,
          },
        };
      });
    },
    [unlockAchievement]
  );

  const addButtonCatchAttempt = useCallback(() => {
    setState((prev) => ({
      ...prev,
      miniGameStats: {
        ...prev.miniGameStats,
        buttonCatchAttempts: prev.miniGameStats.buttonCatchAttempts + 1,
      },
    }));
  }, []);

  const recordMiniGameComplete = useCallback(
    (
      id: MiniGameId,
      metrics?: {
        reflexMs?: number;
        memoryLevel?: number;
        buttonAttempts?: number;
        timeWastedMs?: number;
      }
    ) => {
      setState((prev) => {
        const s = prev.miniGameStats;
        const completed = s.completedGames.includes(id)
          ? s.completedGames
          : [...s.completedGames, id];
        const played = s.playedGames.includes(id) ? s.playedGames : [...s.playedGames, id];
        const bestReflexMs =
          typeof metrics?.reflexMs === 'number'
            ? s.bestReflexMs === null
              ? metrics.reflexMs
              : Math.min(s.bestReflexMs, metrics.reflexMs)
            : s.bestReflexMs;
        const highestMemoryLevel =
          typeof metrics?.memoryLevel === 'number'
            ? Math.max(s.highestMemoryLevel, metrics.memoryLevel)
            : s.highestMemoryLevel;
        const totalTimeWastedMs = s.totalTimeWastedMs + (metrics?.timeWastedMs || 0);
        const nextFrustration = Math.max(0, prev.frustration - 1);

        if (played.length >= 4 && !prev.achievements.includes('unnecessary_entertainer')) {
          setTimeout(() => unlockAchievement('unnecessary_entertainer'), 150);
        }

        return {
          ...prev,
          frustration: nextFrustration,
          miniGameStats: {
            ...s,
            playedGames: played,
            completedGames: completed,
            bestReflexMs,
            highestMemoryLevel,
            totalTimeWastedMs,
          },
        };
      });
    },
    [unlockAchievement]
  );

  // Global keyboard easter eggs & shortcuts: Konami code, "sudo frustration", Ctrl+Shift+D, Ctrl+Shift+J, Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setDemoPanelOpen((prev) => !prev);
        return;
      }

      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        startTour();
        return;
      }

      if (e.key === 'Escape') {
        if (activeMiniGame) {
          setActiveMiniGame(null);
          return;
        }
        if (tourOpen) {
          setTourOpen(false);
          setTourPaused(false);
          return;
        }
      }

      const tag = (e.target as HTMLElement)?.tagName;
      const isInputFocused = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (!isInputFocused) {
        const expected = KONAMI_SEQUENCE[konamiIndexRef.current];
        if (e.key === expected || e.key.toLowerCase() === expected) {
          konamiIndexRef.current += 1;
          if (konamiIndexRef.current === KONAMI_SEQUENCE.length) {
            konamiIndexRef.current = 0;
            unlockAchievement('konami_master');
            unlockAchievement('konami_survivor');
            discoverMiniGame('memory-betrayal', 'secret');
            triggerChaosEvent('legendary', true);
            showToast({
              title: '🕹️ SECRET SEQUENCE',
              message: 'YOU HAVE DISCOVERED SOMETHING THAT SHOULD NOT EXIST.',
              type: 'achievement',
            });
            setState((prev) => ({ ...prev, secretChaosMode: !prev.secretChaosMode, konamiUnlocked: true }));
          }
        } else {
          konamiIndexRef.current = 0;
        }

        if (e.key.length === 1) {
          typedBufferRef.current = (typedBufferRef.current + e.key).slice(-20);
          if (typedBufferRef.current.toLowerCase().endsWith('sudo frustration')) {
            typedBufferRef.current = '';
            memeAudioManager.playSound('vine-boom');
            showToast({
              title: 'root@ux.exe',
              message: 'Permission denied. You are not sufficiently frustrated.',
              type: 'error',
            });
            addFrustration(5);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    addFrustration,
    showToast,
    unlockAchievement,
    triggerChaosEvent,
    startTour,
    activeMiniGame,
    tourOpen,
    discoverMiniGame,
  ]);

  // Existential notifications timer
  useEffect(() => {
    if (!state.settings.existentialNotifications || state.escapeChaos) return;
    const interval = setInterval(() => {
      showToast({
        title: 'Existential Update',
        message: pickRandom(EXISTENTIAL_NOTIFICATIONS),
        type: 'info',
      });
    }, 18000);
    return () => clearInterval(interval);
  }, [state.settings.existentialNotifications, state.escapeChaos, showToast]);

  // Ambient chaos timer (rare random meme/sound)
  useEffect(() => {
    if (!state.settings.ambientChaos || state.escapeChaos) return;
    const interval = setInterval(() => {
      if (Math.random() < 0.45) {
        triggerChaosEvent('random-meme');
      }
    }, 15000);
    return () => clearInterval(interval);
  }, [state.settings.ambientChaos, state.escapeChaos, triggerChaosEvent]);

  return (
    <ChaosContext.Provider
      value={{
        state,
        popups,
        toasts,
        floatingMemes,
        screenShake,
        demoPanelOpen,
        setDemoPanelOpen,
        addFrustration,
        setFrustration,
        registerClick,
        registerFailure,
        unlockAchievement,
        completeStage,
        setCurrentStage,
        updateUserData,
        updateSettings,
        showPopup,
        dismissPopup,
        closeAllPopups,
        showToast,
        dismissToast,
        spawnMeme,
        playSound,
        triggerChaosEvent,
        toggleEscapeChaos,
        toggleDemoMode,
        toggleSecretChaosMode,
        markCertificateGenerated,
        resetExperience,
        incrementUnnecessaryVisits,
        tourOpen,
        tourStage,
        tourPaused,
        tourSkippedStages,
        startTour,
        exitTour,
        pauseTour,
        resumeTour,
        goToTourStage,
        restartTour,
        completeTour,
        activeMiniGame,
        openMiniGame,
        closeMiniGame,
        discoverMiniGame,
        recordMiniGamePlay,
        recordMiniGameComplete,
        addButtonCatchAttempt,
      }}
    >
      {children}
    </ChaosContext.Provider>
  );
};
