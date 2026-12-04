import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, X } from 'lucide-react';

const INACTIVITY_TIMEOUT_MS = 10000;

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

  // Listen for all user interactions to reset the 10-second inactivity timer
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

  // Attempt autoplay with sound whenever the popup opens
  useEffect(() => {
    if (!isOpen) return;
    const video = videoRef.current;
    if (!video) return;

    setNeedsSoundPrompt(false);
    video.currentTime = 0;
    video.muted = false;
    video.volume = 1;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Browser blocked autoplay with sound before user gesture
        setNeedsSoundPrompt(true);
      });
    }
  }, [isOpen]);

  const handlePlayWithSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1;
    video
      .play()
      .then(() => {
        setNeedsSoundPrompt(false);
      })
      .catch(() => {
        setNeedsSoundPrompt(true);
      });
  };

  const handleClose = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    isOpenRef.current = false;
    setIsOpen(false);
    setNeedsSoundPrompt(false);
    startInactivityTimer();
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Inactivity Punishment Video"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        className="anim-blink-border"
        style={{
          position: 'relative',
          width: 'min(60vw, 960px)',
          minWidth: 'min(92vw, 320px)',
          maxHeight: '85vh',
          background: '#111111',
          border: '6px solid var(--ux-pink)',
          outline: '4px dashed var(--ux-yellow)',
          outlineOffset: '4px',
          boxShadow: '12px 12px 0px var(--ux-cyan)',
          padding: '14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            background: 'var(--ux-yellow)',
            color: '#111111',
            padding: '8px 12px',
            border: '3px solid #111111',
            fontFamily: 'var(--font-mono)',
            fontWeight: 900,
            fontSize: 'clamp(0.75rem, 2vw, 0.95rem)',
          }}
        >
          <span>🚨 HELLO?! 7 SECONDS OF INACTIVITY DETECTED 🚨</span>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close inactivity popup"
            style={{
              background: '#ef4444',
              color: '#ffffff',
              border: '3px solid #111111',
              padding: '4px 10px',
              fontWeight: 900,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <X size={16} /> CLOSE
          </button>
        </div>

        {/* Video Container */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            background: '#000000',
            border: '3px solid var(--ux-green)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <video
            ref={videoRef}
            src="/memes/punnet_video.mp4"
            playsInline
            loop
            controls={!needsSoundPrompt}
            style={{
              width: '100%',
              height: 'auto',
              maxHeight: '60vh',
              objectFit: 'contain',
              display: 'block',
            }}
          />

          {needsSoundPrompt && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0, 0, 0, 0.72)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                padding: '16px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  color: 'var(--ux-yellow)',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 900,
                  fontSize: '0.95rem',
                }}
              >
                Browser blocked autoplay with sound!
              </div>
              <button
                type="button"
                onClick={handlePlayWithSound}
                style={{
                  background: 'var(--ux-green)',
                  color: '#111111',
                  border: '4px solid #111111',
                  boxShadow: '5px 5px 0px var(--ux-pink)',
                  padding: '12px 20px',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 900,
                  fontSize: '1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                }}
              >
                <Volume2 size={20} /> PLAY WITH SOUND 🔊
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
