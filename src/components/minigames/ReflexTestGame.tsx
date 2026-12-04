import React, { useEffect, useRef, useState } from 'react';
import { useChaos } from '../../hooks/useChaos';
import { MiniGameResult } from './MiniGameResult';
import type { MiniGameProps } from './miniGameRegistry';

type ReflexPhase = 'ready' | 'waiting' | 'fake-green' | 'green' | 'too-soon' | 'done';

function categorizeReflex(ms: number): string {
  if (ms < 150) return 'Suspiciously Inhuman';
  if (ms <= 250) return 'Surprisingly Competent';
  if (ms <= 400) return 'Average Human';
  if (ms <= 700) return 'Management Material';
  return 'Please Restart Your Brain';
}

export const ReflexTestGame: React.FC<MiniGameProps> = ({ onExit }) => {
  const {
    playSound,
    addFrustration,
    unlockAchievement,
    recordMiniGamePlay,
    recordMiniGameComplete,
    spawnMeme,
  } = useChaos();

  const [phase, setPhase] = useState<ReflexPhase>('ready');
  const [bannerText, setBannerText] = useState('WAIT FOR GREEN...');
  const [subNote, setSubNote] = useState('');
  const [reactionMs, setReactionMs] = useState<number | null>(null);
  const [falseSignalsSeen, setFalseSignalsSeen] = useState<string[]>([]);

  const greenStartRef = useRef<number>(0);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearAllTimers();
  }, []);

  const schedule = (ms: number, fn: () => void) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const startRound = () => {
    clearAllTimers();
    recordMiniGamePlay('reflex-test');
    setPhase('waiting');
    setBannerText('WAIT FOR GREEN...');
    setSubNote('Do not click on red.');
    setReactionMs(null);
    setFalseSignalsSeen([]);

    const roll = Math.random();
    let greenDelay = 1600 + Math.random() * 1800;

    // Deliberate complications
    if (roll < 0.4) {
      // Fake "GO!" while staying red
      schedule(900, () => {
        setBannerText('GO! (WAIT NO, IT IS STILL RED)');
        setFalseSignalsSeen((s) => [...s, 'Displayed "GO!" on a red background']);
        playSound('faaah');
      });
      greenDelay = 2600 + Math.random() * 1000;
    } else if (roll < 0.75) {
      // Brief fake green flash
      schedule(1000, () => {
        setPhase('fake-green');
        setBannerText('GREEN?!');
        setFalseSignalsSeen((s) => [...s, '180ms fake green flash']);
        playSound('popup-appear');
      });
      schedule(1180, () => {
        setPhase('waiting');
        setBannerText('PSYCHE. STILL RED.');
      });
      greenDelay = 2600 + Math.random() * 1100;
    } else if (roll < 0.9) {
      schedule(1100, () => {
        setBannerText('Why are you still staring at this?');
      });
    }

    schedule(greenDelay, () => {
      setPhase('green');
      setBannerText('CLICK NOW!');
      setSubNote('Genuine green signal!');
      greenStartRef.current = performance.now();
      playSound('click-5');
    });
  };

  const handleSurfaceClick = () => {
    if (phase === 'waiting' || phase === 'fake-green') {
      clearAllTimers();
      const wasFake = phase === 'fake-green';
      setPhase('too-soon');
      setBannerText(wasFake ? 'FELL FOR THE FAKE FLASH!' : 'TOO EARLY!');
      setSubNote(
        wasFake
          ? 'That was a 180ms fake green flash. Clicking during waiting does not count.'
          : 'You clicked while the screen was red.'
      );
      addFrustration(2);
      playSound('captcha-failure');
      spawnMeme('confused');
      return;
    }

    if (phase === 'green') {
      clearAllTimers();
      const ms = Math.max(1, Math.round(performance.now() - greenStartRef.current));
      setReactionMs(ms);
      setPhase('done');
      playSound('achievement-unlocked');
      unlockAchievement('reflexively_confused');
      recordMiniGameComplete('reflex-test', {
        reflexMs: ms,
        timeWastedMs: ms,
      });
    }
  };

  if (phase === 'ready') {
    return (
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.86rem' }}>
          Click when the screen turns green. Easy. (Warning: UI may lie.)
        </p>
        <div>
          <button
            type="button"
            onClick={startRound}
            style={{
              background: 'var(--ux-green)',
              color: '#111',
              border: '3px solid #111',
              padding: '10px 20px',
              fontWeight: 900,
              fontFamily: 'var(--font-display)',
            }}
          >
            START REFLEX TEST
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'done' && reactionMs !== null) {
    const category = categorizeReflex(reactionMs);
    return (
      <MiniGameResult
        title="REFLEX MEASURED"
        outcomeMessage={
          falseSignalsSeen.length > 0
            ? `Category: ${category}. (Survived ${falseSignalsSeen.join(' + ')})`
            : `Category: ${category}.`
        }
        stats={[
          { label: 'Reaction Time', value: `${reactionMs} ms` },
          { label: 'Rating', value: category },
          { label: 'Fakeouts Survived', value: falseSignalsSeen.length },
        ]}
        achievementTitle="Reflexively Confused"
        onRestart={startRound}
        onExit={onExit}
      />
    );
  }

  const bg =
    phase === 'green' || phase === 'fake-green'
      ? '#16a34a'
      : phase === 'too-soon'
      ? '#7f1d1d'
      : '#dc2626';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <button
        type="button"
        onClick={handleSurfaceClick}
        style={{
          width: '100%',
          height: '220px',
          background: bg,
          color: '#fff',
          border: '4px solid #fff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          padding: '16px',
          textAlign: 'center',
        }}
      >
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 900 }}>
          {bannerText}
        </span>
        <span style={{ fontSize: '0.8rem', opacity: 0.9 }}>{subNote}</span>
      </button>

      {phase === 'too-soon' && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            type="button"
            onClick={startRound}
            style={{
              background: 'var(--ux-yellow)',
              color: '#111',
              border: '2px solid #111',
              padding: '8px 16px',
              fontWeight: 800,
              fontSize: '0.82rem',
            }}
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};
