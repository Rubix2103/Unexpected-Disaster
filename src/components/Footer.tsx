import React from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';

export const Footer: React.FC = () => {
  const { unlockAchievement, showToast, setDemoPanelOpen, state } = useChaos();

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
          <div style={{ color: 'var(--ux-green)', fontWeight: 700, marginBottom: '4px' }}>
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
    </footer>
  );
};
