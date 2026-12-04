import React from 'react';
import { RotateCcw, X, Award } from 'lucide-react';

interface MiniGameResultProps {
  title: string;
  outcomeMessage: string;
  stats: Array<{ label: string; value: string | number }>;
  achievementTitle?: string;
  onRestart: () => void;
  onExit: () => void;
}

export const MiniGameResult: React.FC<MiniGameResultProps> = ({
  title,
  outcomeMessage,
  stats,
  achievementTitle,
  onRestart,
  onExit,
}) => {
  return (
    <div
      style={{
        background: '#111827',
        border: '3px solid var(--ux-green)',
        padding: '18px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <div style={{ fontFamily: 'var(--font-display)', color: 'var(--ux-yellow)', fontSize: '1.15rem' }}>
        {title}
      </div>

      <p style={{ margin: 0, color: '#e2e8f0', fontStyle: 'italic', fontSize: '0.9rem' }}>
        &ldquo;{outcomeMessage}&rdquo;
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: '8px',
        }}
      >
        {stats.map((s) => (
          <div
            key={s.label}
            style={{
              background: '#090910',
              border: '1px solid #334155',
              padding: '8px',
            }}
          >
            <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>{s.label}</div>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--ux-cyan)' }}>{s.value}</div>
          </div>
        ))}
      </div>

      {achievementTitle && (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            padding: '6px 10px',
            background: '#1c2b1c',
            border: '2px solid var(--ux-green)',
            color: 'var(--ux-green)',
            fontSize: '0.78rem',
            fontWeight: 700,
          }}
        >
          <Award size={14} /> Achievement: {achievementTitle}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={onRestart}
          style={{
            background: 'var(--ux-cyan)',
            color: '#111',
            border: '2px solid #111',
            padding: '8px 14px',
            fontWeight: 800,
            fontSize: '0.8rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
          }}
        >
          <RotateCcw size={14} /> Play Again
        </button>
        <button
          type="button"
          onClick={onExit}
          style={{
            background: '#222',
            color: '#fff',
            border: '2px solid #666',
            padding: '8px 14px',
            fontSize: '0.8rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
          }}
        >
          <X size={14} /> Exit Game
        </button>
      </div>
    </div>
  );
};
