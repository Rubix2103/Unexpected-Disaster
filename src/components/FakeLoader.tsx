import React, { useEffect, useState } from 'react';
import { Loader2, PauseCircle } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';

interface FakeLoaderProps {
  onComplete: () => void;
}

const PROGRESS_STEPS = [10, 19, 14, 67, 42, 99, 98, 100];

const STATUS_MESSAGES = [
  'Checking your existence...',
  'Verifying your mouse movements...',
  'Asking the internet for permission...',
  'Consulting absolutely nobody...',
  'Generating unnecessary paperwork...',
  'Compressing your frustration...',
  'Finalizing your suffering...',
  'Done! (Probably)',
];

export const FakeLoader: React.FC<FakeLoaderProps> = ({ onComplete }) => {
  const { state, addFrustration, triggerChaosEvent } = useChaos();
  const [stepIdx, setStepIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (stepIdx >= PROGRESS_STEPS.length - 1) {
      return;
    }

    const baseMs = state.demoMode ? 420 : 850;
    const delayMs = PROGRESS_STEPS[stepIdx] === 99 ? 4500 : baseMs;
    let pauseTimer: ReturnType<typeof setTimeout> | undefined;

    const timer = setTimeout(() => {
      const next = stepIdx + 1;
      if (next === 3 && !state.demoMode) {
        triggerChaosEvent('processing-tick');
      }
      if (next === 4 && !state.demoMode) {
        setPaused(true);
        addFrustration(2);
        pauseTimer = setTimeout(() => setPaused(false), 1100);
      }
      setStepIdx(next);
    }, delayMs);

    return () => {
      clearTimeout(timer);
      if (pauseTimer) {
        clearTimeout(pauseTimer);
      }
    };
  }, [stepIdx, state.demoMode, addFrustration, triggerChaosEvent]);

  useEffect(() => {
    if (stepIdx === PROGRESS_STEPS.length - 1) {
      triggerChaosEvent('processing-complete');
      const doneTimer = setTimeout(onComplete, 600);
      return () => clearTimeout(doneTimer);
    }
  }, [stepIdx, onComplete, triggerChaosEvent]);

  const progress = PROGRESS_STEPS[stepIdx];
  const message = STATUS_MESSAGES[stepIdx];

  return (
    <div
      className="neon-card"
      style={{
        maxWidth: '580px',
        margin: '0 auto',
        padding: '28px',
        textAlign: 'center',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '14px' }}>
        {paused ? (
          <PauseCircle size={44} color="#FFFF00" />
        ) : (
          <Loader2
            size={44}
            color="#39FF14"
            style={{
              animation: 'spin 1.2s linear infinite',
            }}
          />
        )}
      </div>

      <h2
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--ux-yellow)',
          margin: '0 0 10px 0',
        }}
      >
        Generating your Certificate of Digital Existence
      </h2>

      <p
        style={{
          fontFamily: 'var(--font-mono)',
          color: paused ? '#FF0000' : 'var(--ux-cyan)',
          minHeight: '24px',
          fontWeight: 700,
        }}
      >
        {paused
          ? 'Processing paused due to emotional instability.'
          : message}
      </p>

      <div
        style={{
          width: '100%',
          height: '26px',
          background: '#000',
          border: '3px solid #fff',
          margin: '18px 0 10px 0',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            background:
              progress === 98
                ? '#FF00A8'
                : progress === 100
                ? '#39FF14'
                : 'linear-gradient(90deg, #00FFFF, #FFFF00)',
            transition: 'width 0.35s ease',
          }}
        />
      </div>

      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '1.1rem',
          fontWeight: 800,
          marginBottom: '18px',
        }}
      >
        {progress}%
      </div>

      <button
        type="button"
        onClick={onComplete}
        style={{
          background: '#222',
          color: '#ccc',
          border: '1px dashed #666',
          padding: '6px 12px',
          fontSize: '0.78rem',
          fontFamily: 'var(--font-mono)',
        }}
      >
        Impatient? Skip Fake Processing →
      </button>
    </div>
  );
};
