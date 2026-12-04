import React, { useEffect, useRef, useState } from 'react';
import { useChaos } from '../../hooks/useChaos';
import { pickRandom } from '../../utils/chaosEngine';
import { MiniGameResult } from './MiniGameResult';
import type { MiniGameProps } from './miniGameRegistry';

const LABELS = [
  'CATCH ME',
  'TOO SLOW',
  'NICE TRY',
  'ALMOST',
  'NOT TODAY',
  'SKILL ISSUE',
  'YOU THOUGHT',
];

const OUTCOME_MESSAGES = [
  'Congratulations. You clicked a button. Humanity is proud.',
  'Your reaction time has been referred to management.',
  'That was significantly harder than it needed to be.',
];

export const CatchTheButtonGame: React.FC<MiniGameProps> = ({ onExit }) => {
  const {
    state,
    playSound,
    unlockAchievement,
    addFrustration,
    recordMiniGamePlay,
    recordMiniGameComplete,
    addButtonCatchAttempt,
    spawnMeme,
  } = useChaos();

  const [phase, setPhase] = useState<'ready' | 'playing' | 'done'>('ready');
  const [pos, setPos] = useState({ x: 50, y: 50 }); // percentage within bounded arena
  const [label, setLabel] = useState('CATCH ME');
  const [attempts, setAttempts] = useState(0);
  const [catches, setCatches] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [falseConfidence, setFalseConfidence] = useState(false);
  const [outcome, setOutcome] = useState(OUTCOME_MESSAGES[0]);
  const startTimeRef = useRef<number>(0);

  const calmMode = state.settings.reducedMotion || state.settings.accessibilityMode || state.escapeChaos;

  useEffect(() => {
    if (phase !== 'playing') return;
    const interval = window.setInterval(() => {
      setElapsedMs(Date.now() - startTimeRef.current);
      // Periodically pause to give false confidence
      if (!calmMode && Math.random() < 0.25) {
        setFalseConfidence((prev) => !prev);
      }
    }, 250);
    return () => window.clearInterval(interval);
  }, [phase, calmMode]);

  const startGame = () => {
    recordMiniGamePlay('catch-the-button');
    startTimeRef.current = Date.now();
    setAttempts(0);
    setCatches(0);
    setElapsedMs(0);
    setPos({ x: 50, y: 50 });
    setLabel('CATCH ME');
    setFalseConfidence(false);
    setPhase('playing');
  };

  const dodgeButton = () => {
    if (calmMode || falseConfidence) return false;
    // Progressively easier to catch after 6 attempts so it is always possible
    const dodgeChance = attempts < 3 ? 0.85 : attempts < 6 ? 0.55 : 0.15;
    if (Math.random() < dodgeChance) {
      setPos({
        x: 15 + Math.random() * 70,
        y: 18 + Math.random() * 64,
      });
      setLabel(pickRandom(LABELS));
      setAttempts((a) => a + 1);
      addButtonCatchAttempt();
      playSound('escape');
      return true;
    }
    return false;
  };

  const handleButtonClick = () => {
    setAttempts((a) => a + 1);
    addButtonCatchAttempt();

    // On touch/keyboard, first couple attempts may still dodge unless calmMode
    if (!calmMode && attempts < 2 && dodgeButton()) {
      return;
    }

    const totalMs = Math.max(100, Date.now() - startTimeRef.current);
    setElapsedMs(totalMs);
    setCatches(1);
    setOutcome(pickRandom(OUTCOME_MESSAGES));
    setPhase('done');
    playSound('achievement-unlocked');
    spawnMeme('celebration');
    unlockAchievement('button_hunter');
    recordMiniGameComplete('catch-the-button', {
      buttonAttempts: attempts + 1,
      timeWastedMs: totalMs,
    });
  };

  const handleGiveUp = () => {
    const totalMs = Math.max(100, Date.now() - startTimeRef.current);
    setElapsedMs(totalMs);
    addFrustration(2);
    playSound('sad-trombone');
    setOutcome('You surrendered to a 120px rectangle.');
    setPhase('done');
  };

  if (phase === 'ready') {
    return (
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.86rem' }}>
          It is a simple task. Just click the button.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={startGame}
            style={{
              background: 'var(--ux-green)',
              color: '#111',
              border: '3px solid #111',
              padding: '10px 20px',
              fontWeight: 900,
              fontFamily: 'var(--font-display)',
            }}
          >
            START GAME
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'done') {
    return (
      <MiniGameResult
        title={catches > 0 ? 'BUTTON CAPTURED' : 'BUTTON ESCAPED'}
        outcomeMessage={outcome}
        stats={[
          { label: 'Time Taken', value: `${(elapsedMs / 1000).toFixed(2)}s` },
          { label: 'Attempts', value: attempts },
          { label: 'Successful Clicks', value: catches },
        ]}
        achievementTitle={catches > 0 ? 'Button Hunter' : undefined}
        onRestart={startGame}
        onExit={onExit}
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#94a3b8' }}>
        <span>Attempts: {attempts}</span>
        <span>{falseConfidence ? '🤫 Button is resting...' : '🎯 Catch it!'}</span>
        <span>Time: {(elapsedMs / 1000).toFixed(1)}s</span>
      </div>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '250px',
          background: '#07070d',
          border: '3px solid var(--ux-cyan)',
          overflow: 'hidden',
        }}
      >
        <button
          type="button"
          onMouseEnter={() => {
            dodgeButton();
          }}
          onClick={handleButtonClick}
          style={{
            position: 'absolute',
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            transform: 'translate(-50%, -50%)',
            background: falseConfidence ? 'var(--ux-yellow)' : 'var(--ux-pink)',
            color: '#111',
            border: '3px solid #fff',
            padding: '10px 16px',
            fontWeight: 900,
            fontFamily: 'var(--font-display)',
            fontSize: '0.82rem',
            whiteSpace: 'nowrap',
            transition: calmMode ? 'none' : 'left 0.14s ease, top 0.14s ease',
            boxShadow: '4px 4px 0px #000',
          }}
        >
          {label}
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.72rem', color: '#64748b' }}>
          Tip: Persistent attempts eventually tire out the button.
        </span>
        <button
          type="button"
          onClick={handleGiveUp}
          style={{
            background: '#222',
            color: '#f87171',
            border: '1px solid #ef4444',
            padding: '4px 10px',
            fontSize: '0.74rem',
          }}
        >
          Give Up (+2 Frustration)
        </button>
      </div>
    </div>
  );
};
