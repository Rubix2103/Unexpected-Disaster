import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, X } from 'lucide-react';

const INACTIVITY_TIMEOUT_MS = 7000;

export const InactivityVideoPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [needsSoundPrompt, setNeedsSoundPrompt] = useState(false);
  const timerRef = useRef<number | null>(null);
  const isOpenRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  const clearInactivityTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startInactivityTimer = useCallback(() => {
    clearInactivityTimer();
    if (isOpenRef.current) return;
    timerRef.current = window.setTimeout(() => {
      if (!isOpenRef.current) {
        isOpenRef.current = true;
        setIsOpen(true);
      }
    }, INACTIVITY_TIMEOUT_MS);
  }, [clearInactivityTimer]);

  // Listen for all user interactions to reset the 7-second inactivity timer
  useEffect(() => {
    const handleActivity = () => {
      if (!isOpenRef.current) {
        startInactivityTimer();
      }
    };

    const events: Array<keyof WindowEventMap> = [
      'mousemove',
      'mousedown',
      'pointerdown',
      'click',
      'keydown',
      'scroll',
      'touchstart',
      'wheel',
    ];

    events.forEach((evt) => window.addEventListener(evt, handleActivity, { passive: true }));
    startInactivityTimer();

    return () => {
      clearInactivityTimer();
      events.forEach((evt) => window.removeEventListener(evt, handleActivity));
    };
  }, [startInactivityTimer, clearInactivityTimer]);
  if (!isOpen) return null;
  return null;
};
