import React from 'react';
import { Gamepad2, X } from 'lucide-react';
import { useChaos } from '../../hooks/useChaos';
import { getMiniGameMeta } from './miniGameRegistry';
import { CatchTheButtonGame } from './CatchTheButtonGame';
import { ReflexTestGame } from './ReflexTestGame';
import { MemoryBetrayalGame } from './MemoryBetrayalGame';
import { LoadingSimulatorGame } from './LoadingSimulatorGame';

export const MiniGameManager: React.FC = () => {
  const { activeMiniGame, closeMiniGame } = useChaos();

  if (!activeMiniGame) return null;

  const meta = getMiniGameMeta(activeMiniGame);

  const renderGame = () => {
    switch (activeMiniGame) {
      case 'catch-the-button':
        return <CatchTheButtonGame onExit={closeMiniGame} />;
      case 'reflex-test':
        return <ReflexTestGame onExit={closeMiniGame} />;
      case 'memory-betrayal':
        return <MemoryBetrayalGame onExit={closeMiniGame} />;
      case 'loading-simulator':
        return <LoadingSimulatorGame onExit={closeMiniGame} />;
      default:
        return null;
    }
  };

  return (
    <div
      className="no-print"
      role="dialog"
      aria-modal="true"
      aria-label={meta.title}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1080,
        background: 'rgba(6, 6, 12, 0.84)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px',
      }}
    >
      <div
        style={{
          width: '560px',
          maxWidth: 'calc(100vw - 24px)',
          maxHeight: 'calc(100vh - 24px)',
          overflowY: 'auto',
          background: '#0d0d16',
          color: '#f8fafc',
          border: '4px solid var(--ux-pink)',
          boxShadow: '10px 10px 0px var(--ux-cyan)',
          fontFamily: 'var(--font-mono)',
          padding: '18px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px dashed var(--ux-yellow)',
            paddingBottom: '10px',
            marginBottom: '12px',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Gamepad2 size={18} color="#FF00A8" />
            <div>
              <div style={{ fontSize: '0.68rem', color: 'var(--ux-cyan)', fontWeight: 700 }}>
                THE DEPARTMENT OF UNNECESSARY ENTERTAINMENT
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', color: 'var(--ux-yellow)' }}>
                {meta.icon} {meta.title}
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close Mini-Game"
            onClick={closeMiniGame}
            style={{
              background: '#7f1d1d',
              color: '#fff',
              border: '2px solid #ef4444',
              padding: '4px 8px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.74rem',
              fontWeight: 700,
            }}
          >
            <X size={14} /> EXIT
          </button>
        </div>

        <div
          style={{
            fontSize: '0.75rem',
            color: '#94a3b8',
            marginBottom: '14px',
            padding: '8px 10px',
            background: '#161624',
            borderLeft: '3px solid var(--ux-green)',
          }}
        >
          {meta.instructions}
        </div>

        {renderGame()}
      </div>
    </div>
  );
};
