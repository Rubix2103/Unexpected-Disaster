import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { RotateCcw, Settings as SettingsIcon } from 'lucide-react';
import type { ChaosSoundMode } from '../types/chaos';
import { useChaos } from '../hooks/useChaos';

export const Settings: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    setCurrentStage,
    updateSettings,
    addFrustration,
    setFrustration,
    showToast,
    playSound,
    resetExperience,
  } = useChaos();

  useEffect(() => {
    setCurrentStage('settings');
  }, [setCurrentStage]);

  const s = state.settings;

  return (
    <div className="ux-container">
      <div className="win98-box" style={{ maxWidth: '680px', margin: '0 auto' }}>
        <div className="win98-titlebar">
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <SettingsIcon size={15} /> Control Panel — UX.exe Settings
          </span>
        </div>

        <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Working Accessibility & Audio Settings */}
          <div>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '1.1rem', borderBottom: '2px solid #808080', paddingBottom: '4px' }}>
              Genuine Accessibility &amp; Audio Controls
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                <span>Mute All Sound Effects</span>
                <input
                  type="checkbox"
                  checked={s.muted}
                  onChange={(e) => updateSettings({ muted: e.target.checked })}
                />
              </label>

              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <span>Master Volume ({s.volume}%)</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={s.volume}
                  onChange={(e) => updateSettings({ volume: Number(e.target.value) })}
                  style={{ width: '160px' }}
                />
              </label>

              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                <span>Meme Sounds Enabled</span>
                <input
                  type="checkbox"
                  checked={s.memeSounds}
                  onChange={(e) => updateSettings({ memeSounds: e.target.checked })}
                />
              </label>

              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                <span>Floating Memes Enabled</span>
                <input
                  type="checkbox"
                  checked={s.floatingMemesEnabled}
                  onChange={(e) => updateSettings({ floatingMemesEnabled: e.target.checked })}
                />
              </label>

              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <span>Chaos Sound Mode</span>
                <select
                  value={s.soundMode}
                  onChange={(e) => updateSettings({ soundMode: e.target.value as ChaosSoundMode })}
                  style={{ padding: '4px 8px', border: '2px inset #808080' }}
                >
                  <option value="normal">Normal</option>
                  <option value="chaos">Chaos</option>
                  <option value="unhinged">Unhinged</option>
                  <option value="silent">Silent</option>
                </select>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                <span>Ambient Chaos (Random Background Memes)</span>
                <input
                  type="checkbox"
                  checked={s.ambientChaos}
                  onChange={(e) => updateSettings({ ambientChaos: e.target.checked })}
                />
              </label>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                <span style={{ fontSize: '0.85rem' }}>Preview Audio (Slightly Cursed)</span>
                <button
                  type="button"
                  className="win98-btn"
                  onClick={() => {
                    playSound('test-sound', true);
                    showToast({
                      message: 'Tested a sound. Was it the one you expected? Probably not.',
                      type: 'info',
                    });
                  }}
                >
                  🔊 TEST SOUND
                </button>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                <span>Reduce Animations</span>
                <input
                  type="checkbox"
                  checked={s.reducedMotion}
                  onChange={(e) => updateSettings({ reducedMotion: e.target.checked })}
                />
              </label>

              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                <span>Accessibility Mode (Calm Layout &amp; Static Buttons)</span>
                <input
                  type="checkbox"
                  checked={s.accessibilityMode}
                  onChange={(e) => updateSettings({ accessibilityMode: e.target.checked })}
                />
              </label>
            </div>
          </div>

          {/* Intentionally Useless / Chaotic Settings */}
          <div>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '1.1rem', borderBottom: '2px solid #808080', paddingBottom: '4px' }}>
              Intentionally Questionable Settings
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                <span>Enable Confusing Mode</span>
                <input
                  type="checkbox"
                  checked={s.confusingMode}
                  onChange={(e) => {
                    updateSettings({ confusingMode: e.target.checked });
                    showToast({
                      message: e.target.checked
                        ? 'Confusing Mode enabled. Nothing visibly changed, which is confusing.'
                        : 'You tried to disable confusion. Denied.',
                      type: 'info',
                    });
                  }}
                />
              </label>

              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                <span>Disable Common Sense</span>
                <input
                  type="checkbox"
                  checked={s.commonSenseDisabled}
                  onChange={(e) => {
                    updateSettings({ commonSenseDisabled: e.target.checked });
                    addFrustration(2);
                  }}
                />
              </label>

              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                <span>Enable Aggressive Buttons</span>
                <input
                  type="checkbox"
                  checked={s.aggressiveButtons}
                  onChange={(e) => updateSettings({ aggressiveButtons: e.target.checked })}
                />
              </label>

              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                <span>Enable Existential Notifications</span>
                <input
                  type="checkbox"
                  checked={s.existentialNotifications}
                  onChange={(e) => {
                    updateSettings({ existentialNotifications: e.target.checked });
                    if (e.target.checked) {
                      showToast({
                        title: 'Existential Mode On',
                        message: 'We will now remind you of the void every 18 seconds.',
                        type: 'info',
                      });
                    }
                  }}
                />
              </label>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                <button
                  type="button"
                  className="win98-btn"
                  onClick={() => {
                    const next = Math.max(0, state.frustration - 5);
                    setFrustration(next);
                    showToast({
                      message: 'Attempted to reduce frustration. It barely worked.',
                      type: 'info',
                    });
                  }}
                >
                  Reduce Frustration (-5)
                </button>

                <button
                  type="button"
                  className="win98-btn"
                  onClick={() => {
                    updateSettings({ internetTurnedOff: !s.internetTurnedOff });
                    addFrustration(4);
                    showToast({
                      title: 'Network Error (Fake)',
                      message: 'You cannot turn off the internet from a website. Nice try.',
                      type: 'error',
                    });
                  }}
                >
                  Turn Off The Internet
                </button>
              </div>
            </div>
          </div>

          {/* Genuine Reset */}
          <div
            style={{
              background: '#fee2e2',
              border: '3px solid #dc2626',
              padding: '14px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div>
              <strong style={{ color: '#991b1b' }}>RESET ALL CHAOS</strong>
              <div style={{ fontSize: '0.8rem', color: '#7f1d1d' }}>
                Clears LocalStorage, resets frustration, achievements, and restarts from Home.
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                resetExperience();
                navigate('/');
              }}
              style={{
                background: '#dc2626',
                color: '#fff',
                border: '3px solid #111',
                padding: '10px 16px',
                fontWeight: 900,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <RotateCcw size={16} /> RESET ALL CHAOS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
