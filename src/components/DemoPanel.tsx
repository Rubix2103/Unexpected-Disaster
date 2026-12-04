import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Zap, RotateCcw, Award, ShieldAlert } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';
import { ACHIEVEMENTS } from '../utils/achievements';
import { pickRandom } from '../utils/chaosEngine';
import { MINI_GAME_REGISTRY } from './minigames/miniGameRegistry';

export const DemoPanel: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    demoPanelOpen,
    setDemoPanelOpen,
    toggleDemoMode,
    toggleSecretChaosMode,
    setFrustration,
    showPopup,
    unlockAchievement,
    resetExperience,
    markCertificateGenerated,
    triggerChaosEvent,
    playSound,
    startTour,
    openMiniGame,
  } = useChaos();

  if (!demoPanelOpen) return null;

  return (
    <aside
      className="no-print"
      aria-label="Judge and Developer Demo Control Panel"
      style={{
        position: 'fixed',
        top: '92px',
        left: '16px',
        zIndex: 980,
        width: '320px',
        maxWidth: 'calc(100vw - 32px)',
        maxHeight: 'calc(100vh - 110px)',
        overflowY: 'auto',
        background: '#111118',
        color: '#ffffff',
        border: '3px solid var(--ux-green)',
        boxShadow: '8px 8px 0px var(--ux-pink)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.78rem',
        padding: '14px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #333',
          paddingBottom: '8px',
          marginBottom: '10px',
        }}
      >
        <strong style={{ color: 'var(--ux-green)' }}>JUDGE / DEMO PANEL</strong>
        <button
          type="button"
          aria-label="Close Demo Panel"
          onClick={() => setDemoPanelOpen(false)}
          style={{
            background: '#222',
            color: '#fff',
            border: '1px solid #555',
            padding: '2px 5px',
          }}
        >
          <X size={14} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button
          type="button"
          onClick={() => {
            setDemoPanelOpen(false);
            startTour();
          }}
          style={{
            background: 'var(--ux-yellow)',
            color: '#111',
            border: '2px solid #111',
            padding: '7px 10px',
            fontWeight: 900,
            fontSize: '0.76rem',
            textAlign: 'center',
          }}
        >
          🚌 START THE DISASTER TOUR
        </button>

        <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span>Demo Mode (Low Randomness)</span>
          <input
            type="checkbox"
            checked={state.demoMode}
            onChange={toggleDemoMode}
          />
        </label>

        <div>
          <div style={{ marginBottom: '4px' }}>Set Frustration: {state.frustration}</div>
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            {[0, 25, 50, 75, 100].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setFrustration(val)}
                style={{
                  background: '#222',
                  color: 'var(--ux-yellow)',
                  border: '1px solid #555',
                  padding: '3px 7px',
                  fontSize: '0.72rem',
                }}
              >
                {val}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
          <button
            type="button"
            onClick={() =>
              showPopup(
                {
                  title: 'Demo Popup Triggered',
                  message: 'This popup was summoned by the Judge Demo Panel.',
                  style: 'win98',
                  buttons: [{ label: 'Nice', variant: 'win98', action: () => {} }],
                },
                true
              )
            }
            style={{ background: '#222', color: '#fff', border: '1px solid #666', padding: '5px' }}
          >
            Trigger Popup
          </button>

          <button
            type="button"
            onClick={() => {
              const locked = ACHIEVEMENTS.filter((a) => !state.achievements.includes(a.id));
              const target = locked.length > 0 ? pickRandom(locked) : ACHIEVEMENTS[0];
              unlockAchievement(target.id);
            }}
            style={{
              background: '#222',
              color: 'var(--ux-yellow)',
              border: '1px solid #666',
              padding: '5px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
            }}
          >
            <Award size={12} /> Achievement
          </button>

          <button
            type="button"
            onClick={toggleSecretChaosMode}
            style={{
              background: state.secretChaosMode ? '#FF00A8' : '#222',
              color: '#fff',
              border: '1px solid #666',
              padding: '5px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
            }}
          >
            <Zap size={12} /> Chaos Mode
          </button>

          <button
            type="button"
            onClick={() => navigate('/verification')}
            style={{
              background: '#222',
              color: 'var(--ux-cyan)',
              border: '1px solid #666',
              padding: '5px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
            }}
          >
            <ShieldAlert size={12} /> CAPTCHA
          </button>
        </div>

        <div>
          <div style={{ marginBottom: '4px', color: '#aaa' }}>Quick Jump Stage:</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {[
              { label: 'Home', path: '/' },
              { label: 'Login', path: '/login' },
              { label: 'CAPTCHA', path: '/verification' },
              { label: 'Form', path: '/application' },
              { label: 'Pay', path: '/payment' },
              { label: 'Process', path: '/processing' },
              {
                label: 'Cert',
                path: '/certificate',
                onJump: () => markCertificateGenerated(),
              },
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => {
                  item.onJump?.();
                  navigate(item.path);
                }}
                style={{
                  background: '#1e293b',
                  color: '#fff',
                  border: '1px solid #475569',
                  padding: '3px 6px',
                  fontSize: '0.7rem',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ marginBottom: '4px', color: 'var(--ux-pink)', fontWeight: 700 }}>
            Phase 3 Audio &amp; Meme Triggers:
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px' }}>
            <button
              type="button"
              onClick={() => triggerChaosEvent('form-submit', true)}
              style={{ background: '#222', color: '#fff', border: '1px solid #666', padding: '4px', fontSize: '0.68rem' }}
            >
              Form Meme
            </button>
            <button
              type="button"
              onClick={() => triggerChaosEvent('captcha-failure', true)}
              style={{ background: '#222', color: '#fff', border: '1px solid #666', padding: '4px', fontSize: '0.68rem' }}
            >
              CAPTCHA Fail
            </button>
            <button
              type="button"
              onClick={() => playSound('achievement-unlocked', true)}
              style={{ background: '#222', color: '#fff', border: '1px solid #666', padding: '4px', fontSize: '0.68rem' }}
            >
              Ach. Sound
            </button>
            <button
              type="button"
              onClick={() => triggerChaosEvent('legendary', true)}
              style={{ background: '#4c1d95', color: '#FFFF00', border: '1px solid #a855f7', padding: '4px', fontSize: '0.68rem', fontWeight: 700 }}
            >
              Legendary Event
            </button>
            <button
              type="button"
              onClick={() => triggerChaosEvent('frustration-100', true)}
              style={{ background: '#7f1d1d', color: '#fff', border: '1px solid #ef4444', padding: '4px', fontSize: '0.68rem' }}
            >
              Frustration 100
            </button>
            <button
              type="button"
              onClick={() => triggerChaosEvent('random-meme', true)}
              style={{ background: '#222', color: '#39FF14', border: '1px solid #666', padding: '4px', fontSize: '0.68rem' }}
            >
              Random Meme
            </button>
            <button
              type="button"
              onClick={() => triggerChaosEvent('sound-combo', true)}
              style={{ background: '#222', color: '#00FFFF', border: '1px solid #666', padding: '4px', fontSize: '0.68rem' }}
            >
              Sound Combo
            </button>
            <button
              type="button"
              onClick={() => triggerChaosEvent('payment-failure', true)}
              style={{ background: '#222', color: '#FF00A8', border: '1px solid #666', padding: '4px', fontSize: '0.68rem' }}
            >
              Payment Fail
            </button>
            <button
              type="button"
              onClick={() => triggerChaosEvent('certificate-generated', true)}
              style={{ background: '#222', color: '#FFFF00', border: '1px solid #666', padding: '4px', fontSize: '0.68rem', gridColumn: 'span 2' }}
            >
              Certificate Celebration
            </button>
          </div>
        </div>

        <div
          style={{
            marginTop: '4px',
            padding: '8px',
            background: '#181826',
            border: '1px dashed var(--ux-pink)',
            fontSize: '0.7rem',
            lineHeight: 1.45,
          }}
        >
          <strong style={{ color: 'var(--ux-pink)' }}>UNNECESSARY ENTERTAINMENT:</strong>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '5px' }}>
            {MINI_GAME_REGISTRY.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  setDemoPanelOpen(false);
                  openMiniGame(g.id, 'panel');
                }}
                style={{
                  background: '#222',
                  color: '#fff',
                  border: '1px solid #666',
                  padding: '3px 6px',
                  fontSize: '0.68rem',
                }}
              >
                {g.icon} {g.title}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            marginTop: '4px',
            padding: '8px',
            background: '#181826',
            border: '1px dashed #64748b',
            fontSize: '0.7rem',
            lineHeight: 1.45,
          }}
        >
          <strong style={{ color: 'var(--ux-cyan)' }}>Shortcuts &amp; Easter Eggs:</strong>
          <div>• <code>Ctrl+Shift+D</code>: Toggle Demo Panel</div>
          <div>• <code>Ctrl+Shift+J</code>: Start Disaster Tour</div>
          <div>• <code>Escape</code>: Close Tour / Mini-Game</div>
          <div>• Konami Code (↑↑↓↓←→←→BA)</div>
          <div>• Type <code>sudo frustration</code></div>
          <div>• Click UX.exe logo 5 times</div>
          <div>• Tiny <code>·</code> button in footer</div>
        </div>

        <button
          type="button"
          onClick={resetExperience}
          style={{
            marginTop: '4px',
            background: '#7f1d1d',
            color: '#fff',
            border: '1px solid #ef4444',
            padding: '6px',
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
          }}
        >
          <RotateCcw size={13} /> Reset Experience
        </button>
      </div>
    </aside>
  );
};
