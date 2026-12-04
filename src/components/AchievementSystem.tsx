import React from 'react';
import { Award, Lock } from 'lucide-react';
import { ACHIEVEMENTS } from '../utils/achievements';
import { useChaos } from '../hooks/useChaos';

export const AchievementSystem: React.FC = () => {
  const { state } = useChaos();

  return (
    <section
      aria-label="Achievements"
      style={{
        marginTop: '28px',
        padding: '20px',
        background: '#161622',
        border: '3px solid var(--ux-purple)',
        boxShadow: '6px 6px 0px var(--ux-cyan)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '14px',
        }}
      >
        <h3
          style={{
            margin: 0,
            fontFamily: 'var(--font-display)',
            color: 'var(--ux-yellow)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <Award size={20} /> ACHIEVEMENTS ({state.achievements.length}/{ACHIEVEMENTS.length})
        </h3>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
          gap: '8px',
          marginBottom: '14px',
          padding: '10px',
          background: '#111118',
          border: '2px dashed var(--ux-cyan)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.74rem',
        }}
      >
        <div>
          <span style={{ color: '#94a3b8' }}>Games Discovered: </span>
          <strong style={{ color: 'var(--ux-cyan)' }}>{state.miniGameStats.discoveredGames.length}/4</strong>
        </div>
        <div>
          <span style={{ color: '#94a3b8' }}>Games Played: </span>
          <strong style={{ color: 'var(--ux-yellow)' }}>{state.miniGameStats.playedGames.length}/4</strong>
        </div>
        <div>
          <span style={{ color: '#94a3b8' }}>Games Completed: </span>
          <strong style={{ color: 'var(--ux-green)' }}>{state.miniGameStats.completedGames.length}/4</strong>
        </div>
        <div>
          <span style={{ color: '#94a3b8' }}>Best Reflex: </span>
          <strong style={{ color: 'var(--ux-pink)' }}>
            {state.miniGameStats.bestReflexMs !== null ? `${state.miniGameStats.bestReflexMs} ms` : '—'}
          </strong>
        </div>
        <div>
          <span style={{ color: '#94a3b8' }}>Max Memory Lvl: </span>
          <strong style={{ color: 'var(--ux-cyan)' }}>{state.miniGameStats.highestMemoryLevel}</strong>
        </div>
        <div>
          <span style={{ color: '#94a3b8' }}>Button Attempts: </span>
          <strong style={{ color: 'var(--ux-yellow)' }}>{state.miniGameStats.buttonCatchAttempts}</strong>
        </div>
        <div>
          <span style={{ color: '#94a3b8' }}>Time Wasted: </span>
          <strong style={{ color: 'var(--ux-green)' }}>
            {(state.miniGameStats.totalTimeWastedMs / 1000).toFixed(1)}s
          </strong>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '10px',
        }}
      >
        {ACHIEVEMENTS.map((ach) => {
          const unlocked = state.achievements.includes(ach.id);
          return (
            <div
              key={ach.id}
              style={{
                padding: '10px 12px',
                border: unlocked ? '2px solid var(--ux-green)' : '2px dashed #444',
                background: unlocked ? '#1c2b1c' : '#111118',
                opacity: unlocked ? 1 : 0.65,
              }}
            >
              <div
                style={{
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  color: unlocked ? 'var(--ux-green)' : '#aaa',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>{unlocked ? ach.icon : <Lock size={14} />}</span>
                <span>{ach.title}</span>
              </div>
              <div style={{ fontSize: '0.76rem', color: '#ccc', marginTop: '4px' }}>
                {ach.secret && !unlocked ? 'Secret achievement. Keep breaking things.' : ach.description}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
