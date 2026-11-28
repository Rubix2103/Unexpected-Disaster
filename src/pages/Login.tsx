import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, KeyRound } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';
import { ChaosButton } from '../components/ChaosButton';

const ABSURD_RULES = [
  'At least 8 characters',
  'Must contain a number',
  'Must contain a symbol',
  'Must contain an emoji (e.g. 🗿)',
  'Must contain the name of a fictional country',
  'Must NOT contain the letter "a"',
  'Must contain exactly 2 uppercase letters',
  'Must contain an odd number of vowels',
];

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { state, setCurrentStage, completeStage, updateUserData, registerFailure, addFrustration, showToast } = useChaos();

  const [username, setUsername] = useState(state.userData.username || '');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setCurrentStage('login');
  }, [setCurrentStage]);

  const handleToggleVisibility = () => {
    if (!state.escapeChaos && !state.demoMode && Math.random() < 0.45) {
      showToast({
        title: 'Visibility Toggle Malfunction',
        message: 'We toggled your expectations instead of the password.',
        type: 'warning',
      });
      return;
    }
    setShowPw((v) => !v);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!username.trim()) {
      registerFailure();
      addFrustration(3);
      setErrorMsg('Username cannot be invisible. Unlike our product roadmap.');
      return;
    }

    // First attempt gives a funny misleading error unless in demo/escape mode
    if (attempts === 0 && !state.demoMode && !state.escapeChaos && password.length < 12) {
      setAttempts(1);
      registerFailure();
      addFrustration(4);
      setErrorMsg('You have successfully entered an incorrect password. (Click Login again to bypass.)');
      return;
    }

    updateUserData({ username: username.trim() });
    completeStage('login');
    showToast({
      title: 'Authentication Questionably Accepted',
      message: `Welcome, ${username.trim()}. Proceeding to Humanity Verification.`,
      type: 'success',
    });
    navigate('/verification');
  };

  const handleDemoBypass = () => {
    const demoName = username.trim() || 'Judge_Demo_User';
    updateUserData({ username: demoName });
    completeStage('login');
    navigate('/verification');
  };

  return (
    <div className="ux-container">
      <div
        className="win98-box"
        style={{
          maxWidth: '580px',
          margin: '16px auto',
        }}
      >
        <div className="win98-titlebar">
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <KeyRound size={15} /> UX.exe // Federal Corporate Windows 98 Auth Portal
          </span>
          <span style={{ fontSize: '0.72rem' }}>DEMO LOGIN</span>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '22px' }}>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '0.95rem',
              marginTop: 0,
              background: '#fffbeb',
              border: '2px dotted #78350f',
              padding: '10px',
            }}
          >
            <strong>Notice:</strong> Do not enter real passwords. This is a completely fake
            corporate-government-retro authentication mashup.
          </p>

          <div style={{ marginBottom: '14px' }}>
            <label htmlFor="ux-username" style={{ display: 'block', fontWeight: 700, marginBottom: '4px' }}>
              Username / Designated Human Alias
            </label>
            <input
              id="ux-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. frustrated_citizen_42"
              style={{
                width: '100%',
                padding: '9px',
                border: '2px inset #808080',
                background: '#fff',
              }}
            />
          </div>

          <div style={{ marginBottom: '14px' }}>
            <label htmlFor="ux-password" style={{ display: 'block', fontWeight: 700, marginBottom: '4px' }}>
              Password (Demo Only)
            </label>
            <div style={{ display: 'flex', gap: '6px' }}>
              <input
                id="ux-password"
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter literally anything..."
                style={{
                  flex: 1,
                  padding: '9px',
                  border: '2px inset #808080',
                  background: '#fff',
                }}
              />
              <button
                type="button"
                className="win98-btn"
                onClick={handleToggleVisibility}
                aria-label="Toggle password visibility"
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Absurd Live-Reacting Password Requirements */}
          <div
            style={{
              background: '#111',
              color: '#39FF14',
              padding: '12px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              marginBottom: '16px',
              border: '2px solid #FF00A8',
            }}
          >
            <div style={{ color: '#FFFF00', fontWeight: 800, marginBottom: '6px' }}>
              PASSWORD REQUIREMENTS (LIVE &amp; MOSTLY IGNORED):
            </div>
            <ul style={{ margin: 0, paddingLeft: '18px', lineHeight: 1.55 }}>
              {ABSURD_RULES.map((r, i) => {
                const satisfied =
                  i === 0 ? password.length >= 8 :
                  i === 1 ? /\d/.test(password) :
                  i === 2 ? /[^a-zA-Z0-9\s]/.test(password) :
                  i === 5 ? !password.toLowerCase().includes('a') && password.length > 0 :
                  false;
                return (
                  <li key={r} style={{ color: satisfied ? '#39FF14' : '#fda4af' }}>
                    [{satisfied ? '✓' : '✗'}] {r}
                  </li>
                );
              })}
              {password.length >= 5 && (
                <li style={{ color: '#00FFFF', fontWeight: 700 }}>
                  [?] Must not contain your own hopes and dreams (Newly added!)
                </li>
              )}
            </ul>
          </div>

          {errorMsg && (
            <div
              style={{
                background: '#FF0000',
                color: '#fff',
                padding: '10px',
                fontWeight: 700,
                fontSize: '0.85rem',
                marginBottom: '14px',
              }}
            >
              {errorMsg}
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'space-between' }}>
            <button
              type="button"
              className="win98-btn"
              onClick={handleDemoBypass}
            >
              Quick Demo Login →
            </button>

            <ChaosButton
              type="submit"
              mode={state.demoMode ? 'normal' : 'moving'}
              className="win98-btn"
              style={{
                background: '#39FF14',
                color: '#111',
                padding: '8px 20px',
              }}
            >
              Authenticate →
            </ChaosButton>
          </div>
        </form>
      </div>
    </div>
  );
};
