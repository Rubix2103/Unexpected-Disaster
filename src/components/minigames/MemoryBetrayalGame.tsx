import React, { useEffect, useRef, useState } from 'react';
import { useChaos } from '../../hooks/useChaos';
import { pickRandom } from '../../utils/chaosEngine';
import { MiniGameResult } from './MiniGameResult';
import type { MiniGameProps } from './miniGameRegistry';

const TILES = [
  { id: 0, label: 'LIME', color: '#39FF14' },
  { id: 1, label: 'CYAN', color: '#00FFFF' },
  { id: 2, label: 'PINK', color: '#FF00A8' },
  { id: 3, label: 'GOLD', color: '#FFFF00' },
];

const BETRAYAL_INSTRUCTIONS = [
  'Repeat the sequence. (Or did we swap them? No, probably not.)',
  'Fake Hint: Tile #1 is definitely not in the sequence. (Lie)',
  'Warning: Your short-term memory is being audited by HR.',
  'Are you sure that was Cyan and not Blueish-Green?',
];

export const MemoryBetrayalGame: React.FC<MiniGameProps> = ({ onExit }) => {
  const {
    playSound,
    addFrustration,
    unlockAchievement,
    recordMiniGamePlay,
    recordMiniGameComplete,
    showToast,
  } = useChaos();

  const [phase, setPhase] = useState<'ready' | 'showing' | 'input' | 'done'>('ready');
  const [sequence, setSequence] = useState<number[]>([]);
  const [userIndex, setUserIndex] = useState(0);
  const [activeTile, setActiveTile] = useState<number | null>(null);
  const [level, setLevel] = useState(1); // sequence length = level + 2 (starts at 3)
  const [highestLevel, setHighestLevel] = useState(0);
  const [correctSequences, setCorrectSequences] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [failures, setFailures] = useState(0);
  const [instruction, setInstruction] = useState('Watch the tiles carefully...');
  const [concernNotice, setConcernNotice] = useState<string | null>(null);

  const timersRef = useRef<number[]>([]);
  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const playSequence = (seq: number[]) => {
    clearTimers();
    setPhase('showing');
    setUserIndex(0);
    setInstruction('Watch the sequence. We promise not to change anything.');

    seq.forEach((tileId, idx) => {
      const startMs = 450 + idx * 650;
      timersRef.current.push(
        window.setTimeout(() => {
          setActiveTile(tileId);
          playSound(tileId % 2 === 0 ? 'click-normal' : 'click-5');
        }, startMs)
      );
      timersRef.current.push(
        window.setTimeout(() => {
          setActiveTile(null);
        }, startMs + 380)
      );
    });

    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('input');
        setInstruction(pickRandom(BETRAYAL_INSTRUCTIONS));
      }, 450 + seq.length * 650)
    );
  };

  const generateSequence = (len: number) =>
    Array.from({ length: len }, () => Math.floor(Math.random() * TILES.length));

  const startGame = () => {
    recordMiniGamePlay('memory-betrayal');
    setLevel(1);
    setHighestLevel(0);
    setCorrectSequences(0);
    setTotalAttempts(0);
    setFailures(0);
    setConcernNotice(null);
    const seq = generateSequence(3);
    setSequence(seq);
    playSequence(seq);
  };

  const handleTileClick = (tileId: number) => {
    if (phase !== 'input') return;
    setActiveTile(tileId);
    window.setTimeout(() => setActiveTile(null), 180);

    const expected = sequence[userIndex];
    if (tileId !== expected) {
      const nextFailures = failures + 1;
      setFailures(nextFailures);
      setTotalAttempts((t) => t + 1);
      addFrustration(3);
      playSound('captcha-failure');

      if (nextFailures >= 3) {
        setPhase('done');
        if (highestLevel >= 3) {
          unlockAchievement('memory_not_found');
        }
        recordMiniGameComplete('memory-betrayal', {
          memoryLevel: highestLevel,
          timeWastedMs: 4000,
        });
        return;
      }

      setConcernNotice(`Wrong tile! (${nextFailures}/3 mistakes). Replaying sequence...`);
      timersRef.current.push(window.setTimeout(() => playSequence(sequence), 800));
      return;
    }

    playSound('click-normal');
    const nextIdx = userIndex + 1;
    if (nextIdx >= sequence.length) {
      // Completed round
      const newHighest = Math.max(highestLevel, level);
      setHighestLevel(newHighest);
      setCorrectSequences((c) => c + 1);
      setTotalAttempts((t) => t + 1);
      setConcernNotice('Your performance has raised concerns.');
      showToast({
        title: 'Memory Audit',
        message: 'Your performance has raised concerns.',
        type: 'warning',
      });

      if (newHighest >= 3) {
        unlockAchievement('memory_not_found');
      }

      if (level >= 5) {
        // Max sequence length 7 reached
        setPhase('done');
        playSound('achievement-unlocked');
        recordMiniGameComplete('memory-betrayal', {
          memoryLevel: newHighest,
          timeWastedMs: 6000,
        });
        return;
      }

      const nextLevel = level + 1;
      setLevel(nextLevel);
      const nextSeq = generateSequence(nextLevel + 2);
      setSequence(nextSeq);
      timersRef.current.push(window.setTimeout(() => playSequence(nextSeq), 1000));
    } else {
      setUserIndex(nextIdx);
    }
  };

  if (phase === 'ready') {
    return (
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.86rem' }}>
          Remember the sequence. We promise not to change anything.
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
            START MEMORY TEST
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'done') {
    return (
      <MiniGameResult
        title="MEMORY AUDIT COMPLETE"
        outcomeMessage={
          highestLevel >= 3
            ? 'You remembered sequences despite active psychological interference.'
            : 'HR has flagged your short-term memory for review.'
        }
        stats={[
          { label: 'Highest Level', value: highestLevel },
          { label: 'Correct Sequences', value: correctSequences },
          { label: 'Total Attempts', value: totalAttempts },
        ]}
        achievementTitle={highestLevel >= 3 ? 'Memory Not Found' : undefined}
        onRestart={startGame}
        onExit={onExit}
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#94a3b8' }}>
        <span>Level {level} (Length: {sequence.length})</span>
        <span>Mistakes: {failures}/3</span>
      </div>

      <div
        style={{
          padding: '8px',
          background: '#161624',
          border: '1px dashed var(--ux-yellow)',
          color: 'var(--ux-yellow)',
          fontSize: '0.78rem',
          textAlign: 'center',
        }}
      >
        {instruction}
      </div>

      {concernNotice && (
        <div
          style={{
            padding: '6px 10px',
            background: '#450a0a',
            border: '1px solid #ef4444',
            color: '#fecaca',
            fontSize: '0.75rem',
            textAlign: 'center',
          }}
        >
          ⚠ {concernNotice}
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '10px',
        }}
      >
        {TILES.map((tile) => {
          const lit = activeTile === tile.id;
          return (
            <button
              key={tile.id}
              type="button"
              disabled={phase !== 'input'}
              onClick={() => handleTileClick(tile.id)}
              style={{
                height: '86px',
                background: lit ? tile.color : '#111827',
                color: lit ? '#111' : tile.color,
                border: `3px solid ${tile.color}`,
                fontWeight: 900,
                fontFamily: 'var(--font-display)',
                fontSize: '0.95rem',
                boxShadow: lit ? `0 0 18px ${tile.color}` : 'none',
                transition: 'all 0.12s ease',
              }}
            >
              {tile.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
