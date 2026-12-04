import React, { useEffect, useRef, useState } from 'react';
import { useChaos } from '../../hooks/useChaos';
import { MiniGameResult } from './MiniGameResult';
import type { MiniGameProps } from './miniGameRegistry';

export const LoadingSimulatorGame: React.FC<MiniGameProps> = ({ onExit }) => {
  const {
    playSound,
    addFrustration,
    unlockAchievement,
    recordMiniGamePlay,
    recordMiniGameComplete,
    spawnMeme,
    showToast,
  } = useChaos();

  const [phase, setPhase] = useState<'ready' | 'running' | 'done'>('ready');
  const [progress, setProgress] = useState(12);
  const [status, setStatus] = useState('Initializing existential patience...');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [reversals, setReversals] = useState(0);
  const [forceAttempts, setForceAttempts] = useState(0);
  const [canForce, setCanForce] = useState(false);

  const startRef = useRef<number>(0);

  useEffect(() => {
    if (phase !== 'running') return;

    const clock = window.setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      setElapsedMs(elapsed);
      if (elapsed >= 6000) {
        setCanForce(true);
      }
    }, 250);

    const ticker = window.setInterval(() => {
      setProgress((prev) => {
        const r = Math.random();
        if (prev >= 99) {
          setStatus('Actually, no.');
          setReversals((x) => x + 1);
          addFrustration(1);
          playSound('sad-trombone');
          return 68;
        }
        if (r < 0.28 && prev > 20) {
          const drop = Math.max(8, prev - (8 + Math.floor(Math.random() * 18)));
          setReversals((x) => x + 1);
          addFrustration(1);
          setStatus('Progress reversed due to lack of enthusiasm.');
          return drop;
        }
        if (r < 0.45 && prev >= 75) {
          setStatus('Almost there...');
          spawnMeme('waiting');
          playSound('processing-tick');
          return 99;
        }
        const next = Math.min(99, prev + 7 + Math.floor(Math.random() * 14));
        if (next === 99) {
          setStatus('Almost there...');
          spawnMeme('waiting');
        } else {
          setStatus('Buffering unnecessary metadata...');
        }
        if (Math.random() < 0.2) {
          showToast({
            title: 'Loading Update',
            message: 'Still loading nothing. Thank you for holding.',
            type: 'info',
          });
        }
        return next;
      });
    }, 950);

    return () => {
      window.clearInterval(clock);
      window.clearInterval(ticker);
    };
  }, [phase, addFrustration, playSound, spawnMeme, showToast]);

  const startGame = () => {
    recordMiniGamePlay('loading-simulator');
    startRef.current = Date.now();
    setProgress(12);
    setElapsedMs(0);
    setReversals(0);
    setForceAttempts(0);
    setCanForce(false);
    setStatus('Initializing existential patience...');
    setPhase('running');
  };

  const handleForceCompletion = () => {
    setForceAttempts((f) => f + 1);
    if (!canForce) {
      playSound('record-scratch');
      setStatus('Force completion is still loading...');
      return;
    }
    const totalMs = Math.max(500, Date.now() - startRef.current);
    setElapsedMs(totalMs);
    setPhase('done');
    playSound('achievement-unlocked');
    unlockAchievement('professional_time_waster');
    recordMiniGameComplete('loading-simulator', {
      timeWastedMs: totalMs,
    });
  };

  if (phase === 'ready') {
    return (
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.86rem' }}>
          Experience the thrill of waiting for absolutely nothing.
        </p>
        <div>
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
            START WAITING
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'done') {
    const score = Math.round(elapsedMs / 100) + reversals * 25 + forceAttempts * 10;
    return (
      <MiniGameResult
        title="WAITING COMPLETE"
        outcomeMessage="Congratulations. You successfully waited."
        stats={[
          { label: 'Time Waited', value: `${(elapsedMs / 1000).toFixed(1)}s` },
          { label: 'Reversals', value: reversals },
          { label: 'Force Attempts', value: forceAttempts },
          { label: 'Patience Score', value: score },
        ]}
        achievementTitle="Professional Time Waster"
        onRestart={startGame}
        onExit={onExit}
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'center' }}>
      <div style={{ fontSize: '0.84rem', color: 'var(--ux-cyan)', fontWeight: 700 }}>{status}</div>

      <div style={{ width: '100%', height: '24px', background: '#000', border: '3px solid #fff', overflow: 'hidden' }}>
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            background: progress === 99 ? '#FF00A8' : 'linear-gradient(90deg, #00FFFF, #FFFF00)',
            transition: 'width 0.35s ease',
          }}
        />
      </div>

      <div style={{ fontSize: '1.1rem', fontWeight: 900, color: 'var(--ux-yellow)' }}>{progress}%</div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: '#94a3b8' }}>
        <span>Waited: {(elapsedMs / 1000).toFixed(1)}s</span>
        <span>Reversals: {reversals}</span>
      </div>

      <div>
        <button
          type="button"
          onClick={handleForceCompletion}
          style={{
            background: canForce ? 'var(--ux-green)' : '#222',
            color: canForce ? '#111' : '#94a3b8',
            border: canForce ? '3px solid #111' : '2px dashed #555',
            padding: '9px 16px',
            fontWeight: 900,
            fontSize: '0.82rem',
          }}
        >
          {canForce ? 'FORCE COMPLETION' : 'FORCE COMPLETION (LOCKED FOR 6s)'}
        </button>
      </div>
    </div>
  );
};
