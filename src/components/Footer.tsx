import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, Gamepad2 } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';
import { MINI_GAME_REGISTRY } from './minigames/miniGameRegistry';

export const Footer: React.FC = () => {
  const { unlockAchievement, showToast, setDemoPanelOpen, state, startTour, openMiniGame } = useChaos();
  const [logoClicks, setLogoClicks] = useState(0);
  const [entertainmentOpen, setEntertainmentOpen] = useState(false);

  return (
    <footer
      className="no-print"
      style={{
        marginTop: '60px',
        borderTop: '4px dashed var(--ux-yellow)',
        backgroundColor: '#0c0c12',
        padding: '28px 20px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.8rem',
        color: '#b3b3c6',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div>
          <div
            onClick={() => {
              const next = logoClicks + 1;
              setLogoClicks(next);
              if (next >= 5) {
                setLogoClicks(0);
                openMiniGame('loading-simulator', 'secret');
              }
            }}
            style={{ color: 'var(--ux-green)', fontWeight: 700, marginBottom: '4px', cursor: 'pointer' }}
            title="UX.exe"
          >
            UX.exe © 2026 — Department of Unnecessary Friction
          </div>
          <div style={{ fontSize: '0.72rem', opacity: 0.75 }}>
            Tip: Try the Konami Code or type <code>sudo frustration</code> anywhere.
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
          <Link to="/settings" style={{ color: 'var(--ux-cyan)' }}>
            Useless Settings
          </Link>
          <Link to="/certificate" style={{ color: 'var(--ux-pink)' }}>
            Certificate Vault
          </Link>

          <button
            type="button"
            onClick={startTour}
            style={{
              background: '#1e293b',
              color: 'var(--ux-yellow)',
              border: '1px solid var(--ux-yellow)',
              padding: '4px 10px',
              fontSize: '0.72rem',
            }}
          >
            🚌 Disaster Tour
          </button>

          <button
            type="button"
            onClick={() => setEntertainmentOpen((v) => !v)}
            style={{
              background: '#181826',
              color: 'var(--ux-pink)',
              border: '1px solid var(--ux-pink)',
              padding: '4px 10px',
              fontSize: '0.72rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <Gamepad2 size={12} />
            Unnecessary Entertainment ({state.miniGameStats.discoveredGames.length}/4)
          </button>

          <button
            type="button"
            onClick={() => setDemoPanelOpen((v) => !v)}
            style={{
              background: state.demoMode ? 'var(--ux-green)' : '#222',
              color: state.demoMode ? '#111' : '#fff',
              border: '1px solid #666',
              padding: '4px 10px',
              fontSize: '0.72rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
            title="Toggle Judge/Demo Control Panel (Ctrl+Shift+D)"
          >
            <SlidersHorizontal size={12} />
            Demo Panel
          </button>

          {/* Hidden tiny secret button */}
          <button
            type="button"
            aria-label="Tiny secret button"
            onClick={() => {
              unlockAchievement('useless_finder');
              showToast({
                title: 'Secret Found',
                message: 'Congratulations. You found something useless.',
                type: 'success',
              });
            }}
            style={{
              width: '14px',
              height: '14px',
              padding: 0,
              background: '#1a1a24',
              border: '1px solid #2b2b3a',
              color: '#3a3a4d',
              fontSize: '8px',
              lineHeight: 1,
            }}
            title="?"
          >
            ·
          </button>
        </div>
      </div>

      {entertainmentOpen && (
        <div
          style={{
            maxWidth: '1200px',
            margin: '16px auto 0 auto',
            padding: '14px',
            background: '#13131f',
            border: '2px dashed var(--ux-pink)',
          }}
        >
          <div style={{ color: 'var(--ux-yellow)', fontWeight: 800, marginBottom: '4px' }}>
            UNNECESSARY ENTERTAINMENT
          </div>
          <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: '10px' }}>
            These activities serve absolutely no purpose.
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '10px',
            }}
          >
            {MINI_GAME_REGISTRY.map((game) => {
              const discovered = state.miniGameStats.discoveredGames.includes(game.id);
              return (
                <div
                  key={game.id}
                  style={{
                    padding: '10px',
                    background: '#0c0c14',
                    border: discovered ? '1px solid var(--ux-green)' : '1px dashed #444',
                  }}
                >
                  {discovered ? (
                    <>
                      <div style={{ fontWeight: 700, color: 'var(--ux-green)', marginBottom: '4px' }}>
                        {game.icon} {game.title}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#cbd5e1', marginBottom: '8px' }}>
                        {game.description}
                      </div>
                      <button
                        type="button"
                        onClick={() => openMiniGame(game.id, 'footer')}
                        style={{
                          background: 'var(--ux-cyan)',
                          color: '#111',
                          border: '1px solid #111',
                          padding: '4px 10px',
                          fontSize: '0.72rem',
                          fontWeight: 800,
                        }}
                      >
                        Play Mini-Game
                      </button>
                    </>
                  ) : (
                    <>
                      <div style={{ fontWeight: 700, color: '#64748b', marginBottom: '4px' }}>
                        🔒 Undiscovered Mini-Game
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontStyle: 'italic' }}>
                        Hint: {game.hint}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </footer>
  );
};
