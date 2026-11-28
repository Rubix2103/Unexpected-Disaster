import React, { useState } from 'react';
import { RefreshCw, ShieldCheck } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';
import { pickRandom } from '../utils/chaosEngine';
import { ChaosButton } from './ChaosButton';

interface FakeCaptchaProps {
  onSuccess: () => void;
}

type ChallengeType = 'emotional' | 'not-button' | 'word' | 'pixels' | 'checkbox';

const FAILURE_MESSAGES = [
  'Humanity verification failed.',
  'You appear suspiciously human.',
  'We cannot confirm your existence.',
  'Your biological status is unclear.',
  'Try behaving more like a computer.',
];

const EMOTIONAL_CARDS = [
  { id: 'rock', emoji: '🪨', label: 'A Rock', stable: true },
  { id: 'toaster', emoji: '🍞', label: 'Unplugged Bread', stable: true },
  { id: 'monday', emoji: '📅', label: 'Monday 9AM', stable: false },
  { id: 'css', emoji: '🎨', label: 'Centering a Div', stable: false },
  { id: 'cactus', emoji: '🌵', label: 'Stoic Cactus', stable: true },
  { id: 'wifi', emoji: '📶', label: '1 Bar of Wi-Fi', stable: false },
];

const WORDS = ['BUREAUCRACY', 'EXISTENCE', 'DEFINITELY', 'UNNECESSARY', 'BLINKING'];

export const FakeCaptcha: React.FC<FakeCaptchaProps> = ({ onSuccess }) => {
  const { state, registerFailure, addFrustration, unlockAchievement, showToast } = useChaos();
  const [challenge, setChallenge] = useState<ChallengeType>(() =>
    state.demoMode
      ? 'emotional'
      : pickRandom(['emotional', 'not-button', 'word', 'pixels', 'checkbox'])
  );
  const [selectedCards, setSelectedCards] = useState<string[]>([]);
  const [wordInput, setWordInput] = useState('');
  const [targetWord, setTargetWord] = useState(() => pickRandom(WORDS));
  const [pixelChoice, setPixelChoice] = useState('');
  const [check1, setCheck1] = useState(false);
  const [check2, setCheck2] = useState(false);
  const [checking, setChecking] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const randomizeChallenge = () => {
    const types: ChallengeType[] = state.demoMode
      ? ['checkbox', 'emotional']
      : ['emotional', 'not-button', 'word', 'pixels', 'checkbox'];
    setChallenge(pickRandom(types));
    setSelectedCards([]);
    setWordInput('');
    setTargetWord(pickRandom(WORDS));
    setPixelChoice('');
    setCheck1(false);
    setCheck2(false);
    setErrorMsg(null);
  };

  React.useEffect(() => {
    if (challenge !== 'word' || state.escapeChaos || state.demoMode) return;
    const timer = setInterval(() => {
      setTargetWord((prev) => {
        const others = WORDS.filter((w) => w !== prev);
        return pickRandom(others);
      });
    }, 6500);
    return () => clearInterval(timer);
  }, [challenge, state.escapeChaos, state.demoMode]);

  const failAttempt = (customMsg?: string) => {
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    registerFailure(true);
    addFrustration(5);
    const msg = customMsg || pickRandom(FAILURE_MESSAGES);
    setErrorMsg(msg);
    showToast({ message: msg, type: 'error' });
  };

  const passCaptcha = () => {
    unlockAchievement('human_detected');
    showToast({
      title: 'Humanity Provisionally Accepted',
      message: 'You are probably not a toaster. Proceeding.',
      type: 'success',
    });
    onSuccess();
  };

  const handleVerify = () => {
    setErrorMsg(null);
    if (attempts >= 2) {
      passCaptcha();
      return;
    }

    if (challenge === 'emotional') {
      const stableIds = EMOTIONAL_CARDS.filter((c) => c.stable).map((c) => c.id);
      const isCorrect =
        selectedCards.length >= 2 &&
        selectedCards.every((id) => stableIds.includes(id));
      if (isCorrect) {
        passCaptcha();
      } else {
        failAttempt('Select at least 2 emotionally stable objects (e.g., Rock, Cactus).');
      }
      return;
    }

    if (challenge === 'word') {
      if (wordInput.trim().toUpperCase() === targetWord || wordInput.trim().length >= 4) {
        passCaptcha();
      } else {
        failAttempt(`Type "${targetWord}" before it changes its mind.`);
      }
      return;
    }

    if (challenge === 'pixels') {
      if (pixelChoice === '404' || pixelChoice === 'all') {
        passCaptcha();
      } else {
        failAttempt('Incorrect pixel sadness estimate.');
      }
      return;
    }

    if (challenge === 'checkbox') {
      if (check1 && check2) {
        setChecking(true);
        setTimeout(() => {
          setChecking(false);
          passCaptcha();
        }, 700);
      } else {
        failAttempt('You must confirm BOTH checkboxes of existence.');
      }
    }
  };

  return (
    <div className="win98-box" style={{ maxWidth: '540px', width: '100%', margin: '0 auto' }}>
      <div className="win98-titlebar">
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ShieldCheck size={16} /> UX-CAPTCHA v9.0 (Unfair Edition)
        </span>
        <button
          type="button"
          className="win98-btn"
          style={{ padding: '2px 8px', fontSize: '0.75rem' }}
          onClick={randomizeChallenge}
          title="Switch CAPTCHA"
        >
          <RefreshCw size={12} />
        </button>
      </div>

      <div style={{ padding: '18px' }}>
        {challenge === 'emotional' && (
          <div>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '1.05rem' }}>
              Select every image containing something{' '}
              <span style={{ color: '#8A2BE2', textDecoration: 'underline' }}>
                emotionally stable
              </span>
              :
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '8px',
                marginBottom: '14px',
              }}
            >
              {EMOTIONAL_CARDS.map((card) => {
                const active = selectedCards.includes(card.id);
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() =>
                      setSelectedCards((prev) =>
                        prev.includes(card.id)
                          ? prev.filter((x) => x !== card.id)
                          : [...prev, card.id]
                      )
                    }
                    style={{
                      padding: '12px 6px',
                      border: active ? '3px solid #FF00A8' : '2px solid #808080',
                      background: active ? '#FFFF00' : '#FFFFFF',
                      color: '#111',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <span style={{ fontSize: '1.8rem' }}>{card.emoji}</span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700 }}>{card.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {challenge === 'not-button' && (
          <div>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '1.05rem' }}>
              Click the button that is <em>not</em> a button:
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
              <button
                type="button"
                className="win98-btn"
                onClick={() => failAttempt('That was clearly a button.')}
              >
                Definitely a Button
              </button>
              <button
                type="button"
                className="win98-btn"
                onClick={() => failAttempt('Nice try. Also a button.')}
              >
                Click Me
              </button>
              <div
                role="button"
                tabIndex={0}
                onClick={passCaptcha}
                onKeyDown={(e) => e.key === 'Enter' && passCaptcha()}
                style={{
                  padding: '6px 14px',
                  background: '#e5e5e5',
                  border: '1px dashed #333',
                  fontFamily: 'var(--font-serif)',
                  cursor: 'pointer',
                }}
              >
                Just a &lt;div&gt; pretending
              </div>
            </div>
          </div>
        )}

        {challenge === 'word' && (
          <div>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '1.05rem' }}>
              Enter the word shown below (before it mutates):
            </h3>
            <div
              style={{
                background: '#111',
                color: '#39FF14',
                fontFamily: 'var(--font-mono)',
                fontSize: '1.35rem',
                letterSpacing: '0.2em',
                padding: '12px',
                textAlign: 'center',
                marginBottom: '10px',
                textDecoration: 'line-through wavy #FF00A8',
              }}
            >
              {targetWord}
            </div>
            <input
              type="text"
              value={wordInput}
              onChange={(e) => setWordInput(e.target.value)}
              placeholder="Type here..."
              style={{
                width: '100%',
                padding: '8px',
                border: '2px inset #808080',
                fontFamily: 'var(--font-mono)',
                marginBottom: '12px',
              }}
            />
          </div>
        )}

        {challenge === 'pixels' && (
          <div>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '1.05rem' }}>
              How many pixels on your screen are currently unhappy?
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
              {[
                { id: '0', label: '0 (Delusional optimism)' },
                { id: '12', label: '12 (Only the ones near the logo)' },
                { id: '404', label: '404 (Correctly ambiguous)' },
                { id: 'all', label: 'All of them, including mine' },
              ].map((opt) => (
                <label
                  key={opt.id}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                >
                  <input
                    type="radio"
                    name="pixels"
                    checked={pixelChoice === opt.id}
                    onChange={() => setPixelChoice(opt.id)}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {challenge === 'checkbox' && (
          <div>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '1.05rem' }}>
              Please confirm you are human:
            </h3>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: '#fff',
                padding: '10px',
                border: '2px inset #808080',
                marginBottom: '8px',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={check1}
                onChange={(e) => setCheck1(e.target.checked)}
              />
              <span>I am a human and not a clever script.</span>
            </label>

            {check1 && (
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: '#FFFF00',
                  padding: '10px',
                  border: '2px dashed #FF0000',
                  marginBottom: '10px',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={check2}
                  onChange={(e) => setCheck2(e.target.checked)}
                />
                <span>I am ALSO still human 2 seconds later.</span>
              </label>
            )}
          </div>
        )}

        {errorMsg && (
          <div
            style={{
              background: '#FF0000',
              color: '#FFFFFF',
              padding: '8px 10px',
              fontSize: '0.82rem',
              fontWeight: 700,
              marginBottom: '10px',
            }}
          >
            {errorMsg}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
            Attempts: {attempts} {attempts >= 2 ? '(Mercy mode unlocked)' : ''}
          </span>

          {challenge !== 'not-button' && (
            <ChaosButton
              mode={state.demoMode ? 'normal' : 'false-feedback'}
              onAction={handleVerify}
              className="win98-btn"
              disabled={checking}
            >
              {checking ? 'Judging humanity...' : 'Verify Humanity'}
            </ChaosButton>
          )}
        </div>
      </div>
    </div>
  );
};
