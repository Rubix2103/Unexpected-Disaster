import React from 'react';
import { AlertTriangle, Flame, Smile } from 'lucide-react';
import { useFrustration } from '../hooks/useFrustration';
import { useChaos } from '../hooks/useChaos';

export const FrustrationMeter: React.FC = () => {
  const { score, level } = useFrustration();
  const { state } = useChaos();
  const pct = Math.min(100, Math.max(0, score));
  const shouldShake = level.shake && !state.escapeChaos && !state.settings.reducedMotion;

  return (
    <div
      className={shouldShake ? 'anim-shake' : ''}
      role="status"
      aria-label={`Frustration meter: ${score} percent, status ${level.label}`}
      style={{
        backgroundColor: level.bgColor,
        border: `3px solid ${level.color}`,
        padding: '8px 14px',
        boxShadow: `4px 4px 0px ${level.color}`,
        fontFamily: 'var(--font-mono)',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        minWidth: '230px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          fontSize: '0.78rem',
          fontWeight: 700,
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: level.color }}>
          {score >= 80 ? (
            <Flame size={15} />
          ) : score >= 26 ? (
            <AlertTriangle size={15} />
          ) : (
            <Smile size={15} />
          )}
          FRUSTRATION: {score}
        </span>
        <span style={{ color: '#fff', opacity: 0.9, fontSize: '0.7rem' }}>
          {state.clicks} clicks
        </span>
      </div>

      <div
        style={{
          width: '100%',
          height: '10px',
          backgroundColor: '#111',
          border: '1px solid #fff',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            backgroundColor: level.color,
            transition: 'width 0.35s ease, background-color 0.35s ease',
          }}
        />
      </div>

      <div
        style={{
          fontSize: '0.72rem',
          color: level.color,
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
        }}
      >
        Status: {level.label}
      </div>
    </div>
  );
};
