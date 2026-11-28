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
