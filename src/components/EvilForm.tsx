import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useChaos } from '../hooks/useChaos';
import { soundEngine } from '../utils/soundEngine';
import { ChaosButton } from './ChaosButton';
import { GroutPourOverlay } from './GroutPourOverlay';

interface EvilFormProps {
  onComplete: () => void;
}

const COUNTRIES = [
  'Earth',
  'Mars',
  'The Internet',
  'Somewhere',
  'Unknown',
  'I refuse to answer',
  'Other',
];

const WEIRD_MONTHS = [
  'Jan-ish',
  'Februerror',
  'March?',
  'Apricot',
  'Maybe',
  'Junebug',
  'Juno',
  'Augustus',
  'Septembler',
  'Octopus',
  'Novemburr',
  'Decembye',
];

const PHONE_CODES = ['+00', '+404', '+999', '+1-ish', '+42', '+∞'];

export const EvilForm: React.FC<EvilFormProps> = ({ onComplete }) => {
  const { state, updateUserData, addFrustration, registerFailure, showToast, triggerChaosEvent } = useChaos();
  const [section, setSection] = useState<1 | 2 | 3>(1);
  const [nameWarned, setNameWarned] = useState(false);
  const [emailAbsurdMode, setEmailAbsurdMode] = useState(true);
  const [ageHexMode, setAgeHexMode] = useState(true);
  const [pickerYear, setPickerYear] = useState(1899);
  const [pickerMonth, setPickerMonth] = useState(0);
  const [reasonRuleIndex, setReasonRuleIndex] = useState(0);
  const [isPouringGrout, setIsPouringGrout] = useState(false);
  const [groutShaking, setGroutShaking] = useState(false);
  const groutTimersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      groutTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const data = state.userData;

  const filledCount = useMemo(() => {
    let count = 0;
    if (data.fullName.trim()) count++;
    if (data.email.trim()) count++;
    if (data.age.trim()) count++;
    if (data.dob) count++;
    if (data.country) count++;
    if (data.phone.trim()) count++;
    if (data.occupation.trim()) count++;
    if (data.reason.trim()) count++;
    if (data.confirmExist) count++;
    return count;
  }, [data]);

  // Lying progress bar logic
  const lyingProgress = useMemo(() => {
    if (state.escapeChaos) return Math.round((filledCount / 9) * 100);
    const lyingMap = [3, 101, 14, 100, 2, 88, 41, 12, 99, 100];
    return lyingMap[filledCount] ?? 101;
  }, [filledCount, state.escapeChaos]);

  const lyingLabel = useMemo(() => {
    if (lyingProgress === 3) return 'Almost done! (3%)';
    if (lyingProgress === 101) return '101% — Overqualified';
    if (lyingProgress === 100 && filledCount < 8) return '100% Complete (Lie)';
    return `${lyingProgress}% — Progress is an illusion`;
  }, [lyingProgress, filledCount]);

  const reasonRules = [
    'Minimum 500 characters required.',
    'Actually, maximum 20 characters.',
    'Your answer is too emotionally convincing. Proceed anyway.',
  ];

  const fillCurrentStageWithGrout = (targetSection: 1 | 2 | 3) => {
    if (targetSection === 1) {
      setEmailAbsurdMode(true);
      setAgeHexMode(true);
      updateUserData({
        fullName: 'Grout',
        email: 'grout.com',
        age: '2A',
        favoriteNumber: '42',
      });
    } else if (targetSection === 2) {
      setPickerYear(1999);
      setPickerMonth(3);
      updateUserData({
        dob: '1999-04-20',
        country: 'The Internet',
        phoneCode: '+42',
        phone: '420-GROUT-69',
      });
    } else {
      updateUserData({
        occupation: 'Certified Grout Applicator',
        reason:
          'Grout fills all cracks in society, relationships, and poorly validated HTML forms. I am 100% Grout.',
        confirmExist: true,
      });
    }
  };

  const handleGroutBharDenge = () => {
    if (isPouringGrout) return;
    groutTimersRef.current.forEach((id) => window.clearTimeout(id));
    groutTimersRef.current = [];

    const activeSection = section;
    setIsPouringGrout(true);
    soundEngine.markInteracted();

    const t1 = window.setTimeout(() => {
      setGroutShaking(true);
      soundEngine.play('popup');
    }, 850);

    const t2 = window.setTimeout(() => {
      fillCurrentStageWithGrout(activeSection);
    }, 2250);

    const t3 = window.setTimeout(() => {
      setGroutShaking(false);
    }, 2400);

    const t4 = window.setTimeout(() => {
      setIsPouringGrout(false);
      showToast({
        title: '🧱 GROUT BHAR DIYA!',
        message: `Stage ${activeSection} has been structurally reinforced with Grade-A Grout.`,
        type: 'success',
      });
    }, 3250);

    groutTimersRef.current = [t1, t2, t3, t4];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!data.fullName.trim()) {
      registerFailure();
      addFrustration(3);
      showToast({ message: 'Please enter at least a fictional name.', type: 'error' });
      return;
    }

    if (!nameWarned && !state.demoMode && !state.escapeChaos) {
      setNameWarned(true);
      registerFailure();
      addFrustration(3);
      showToast({
        title: 'Name Validation Error',
        message: 'Your name appears too normal. Click Submit again to force acceptance.',
        type: 'warning',
      });
      return;
    }

    if (!data.confirmExist) {
      registerFailure();
      addFrustration(4);
      showToast({
        message: 'You must check "Confirm that you exist" (even if you are unsure).',
        type: 'error',
      });
      return;
    }

    triggerChaosEvent('form-submit');
    setTimeout(() => {
      onComplete();
    }, 380);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`brutal-card ${groutShaking ? 'anim-shake' : ''}`}
      style={{ maxWidth: '720px', margin: '0 auto', padding: '24px', position: 'relative' }}
    >
      <GroutPourOverlay active={isPouringGrout} />
      {/* Lying Progress Bar */}
      <div
        style={{
          background: '#111',
          color: '#fff',
          padding: '12px 16px',
          marginBottom: '20px',
          border: '3px solid var(--ux-cyan)',
          fontFamily: 'var(--font-mono)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '6px' }}>
          <span style={{ color: 'var(--ux-yellow)', fontWeight: 700 }}>{lyingLabel}</span>
          <span style={{ color: '#888', fontSize: '0.72rem' }}>
            (Actual section: {section}/3)
          </span>
        </div>
        <div style={{ width: '100%', height: '14px', background: '#222', border: '1px solid #fff', overflow: 'hidden' }}>
          <div
            style={{
              width: `${Math.min(100, lyingProgress)}%`,
              height: '100%',
              background: lyingProgress > 90 ? 'var(--ux-pink)' : 'var(--ux-green)',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* Section Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
        {([1, 2, 3] as const).map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => setSection(sec)}
            style={{
              padding: '8px 14px',
              border: '3px solid #111',
              background: section === sec ? 'var(--ux-yellow)' : '#e4e4e7',
              fontWeight: 800,
              fontFamily: sec === 2 ? 'var(--font-serif)' : 'var(--font-mono)',
            }}
          >
            {sec === 1 ? '1. Identity Crisis' : sec === 2 ? '2. Temporal & Spatial' : '3. Existential Essay'}
          </button>
        ))}
      </div>

      {section === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontWeight: 800, display: 'block', marginBottom: '4px' }}>
              Full Name <span style={{ fontSize: '0.75rem', color: '#666' }}>(Enter your name normally)</span>
            </label>
            <input
              type="text"
              value={data.fullName}
              onChange={(e) => updateUserData({ fullName: e.target.value })}
              placeholder="Jane Doe"
              style={{ width: '100%', padding: '10px', border: '3px solid #111' }}
            />
            {nameWarned && (
              <div style={{ color: '#FF0000', fontSize: '0.78rem', fontWeight: 700, marginTop: '4px' }}>
                Warning: Your name appears too normal. Override enabled.
              </div>
            )}
          </div>

          <div>
            <label style={{ fontWeight: 800, display: 'block', marginBottom: '4px' }}>
              Email Address
            </label>
            <input
              type="text"
              value={data.email}
              onChange={(e) => {
                updateUserData({ email: e.target.value });
                if (emailAbsurdMode && e.target.value.includes('@')) {
                  setEmailAbsurdMode(false);
                }
              }}
              placeholder="you@example.com"
              style={{ width: '100%', padding: '10px', border: '3px dashed #8A2BE2' }}
            />
            <div style={{ fontSize: '0.76rem', color: '#b91c1c', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
              {emailAbsurdMode
                ? 'Validation rule: Please enter an email address that does NOT contain the @ symbol. (Or ignore this rule.)'
                : 'Fine, we will accept your boring @ email.'}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            <div>
              <label style={{ fontWeight: 800, display: 'block', marginBottom: '4px' }}>
                Age
              </label>
              <input
                type="text"
                value={data.age}
                onChange={(e) => updateUserData({ age: e.target.value })}
                placeholder={ageHexMode ? 'e.g. 0x19 or 25' : '25'}
                style={{ width: '100%', padding: '10px', border: '3px solid #111' }}
              />
              <div style={{ fontSize: '0.74rem', color: '#6b21a8', marginTop: '3px' }}>
                {ageHexMode ? 'Please enter your age in hexadecimal.' : 'Decimal accepted begrudgingly.'}{' '}
                <button
                  type="button"
                  onClick={() => setAgeHexMode((v) => !v)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#2563eb',
                    textDecoration: 'underline',
                    padding: 0,
                    fontSize: '0.74rem',
                  }}
                >
                  Use normal numbers
                </button>
              </div>
            </div>

            <div>
              <label style={{ fontWeight: 800, display: 'block', marginBottom: '4px' }}>
                Favorite Number
              </label>
              <input
                type="number"
                value={data.favoriteNumber}
                onChange={(e) => updateUserData({ favoriteNumber: e.target.value })}
                style={{ width: '100%', padding: '10px', border: '3px solid #111' }}
              />
            </div>
          </div>
        </div>
      )}

      {section === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Deliberately inconvenient date picker */}
          <div style={{ border: '2px solid #111', padding: '12px', background: '#fef08a' }}>
            <label style={{ fontWeight: 800, display: 'block', marginBottom: '6px' }}>
              Date of Birth (Inconvenient Picker™)
            </label>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', gap: '8px' }}>
              <button
                type="button"
                onClick={() => {
                  setPickerYear((y) => y - 1);
                  setPickerMonth((m) => (m + 11) % 12);
                }}
                style={{ padding: '4px 10px', border: '2px solid #111', background: '#fff' }}
              >
                ← Prev
              </button>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                {WEIRD_MONTHS[pickerMonth]} {pickerYear}
              </span>
              <button
                type="button"
                title="Tiny next month button"
                onClick={() => {
                  // Occasionally jumps!
                  const jump = !state.escapeChaos && Math.random() < 0.35 ? 3 : 1;
                  setPickerYear((y) => y + (pickerMonth + jump >= 12 ? 1 : 0));
                  setPickerMonth((m) => (m + jump) % 12);
                }}
                style={{
                  padding: '1px 4px',
                  fontSize: '9px',
                  border: '1px solid #111',
                  background: '#fff',
                }}
              >
                &gt;
              </button>
            </div>
            <div style={{ fontSize: '0.75rem', marginBottom: '6px' }}>
              Tired of time-traveling from 1899? Direct input fallback:
            </div>
            <input
              type="date"
              value={data.dob}
              onChange={(e) => updateUserData({ dob: e.target.value })}
              style={{ padding: '6px', border: '2px solid #111', width: '100%' }}
            />
          </div>

          <div>
            <label style={{ fontWeight: 800, display: 'block', marginBottom: '4px' }}>
              Country of Residence
            </label>
            <select
              value={data.country}
              onChange={(e) => updateUserData({ country: e.target.value })}
              style={{
                width: '100%',
                padding: '10px',
                border: '3px solid #111',
                fontFamily: 'var(--font-chaos)',
                fontWeight: 700,
              }}
            >
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontWeight: 800, display: 'block', marginBottom: '4px' }}>
              Phone Number (Mutating Country Code)
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <select
                value={data.phoneCode}
                onChange={(e) => {
                  const chosen = e.target.value;
                  const mutated =
                    !state.escapeChaos && !state.demoMode
                      ? PHONE_CODES[(PHONE_CODES.indexOf(chosen) + 1) % PHONE_CODES.length]
                      : chosen;
                  updateUserData({ phoneCode: mutated });
                  if (mutated !== chosen) {
                    showToast({ message: `Code auto-corrected from ${chosen} to ${mutated}.`, type: 'info' });
                  }
                }}
                style={{ padding: '10px', border: '3px solid #111', background: '#e0f2fe' }}
              >
                {PHONE_CODES.map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
              <input
                type="tel"
                value={data.phone}
                onChange={(e) => updateUserData({ phone: e.target.value })}
                placeholder="555-0199"
                style={{ flex: 1, padding: '10px', border: '3px solid #111' }}
              />
            </div>
          </div>
        </div>
      )}

      {section === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontWeight: 800, display: 'block', marginBottom: '4px' }}>
              Occupation
            </label>
            <input
              type="text"
              value={data.occupation}
              onChange={(e) => updateUserData({ occupation: e.target.value })}
              placeholder="Professional Tab Opener"
              style={{ width: '100%', padding: '10px', border: '3px solid #111' }}
            />
          </div>

          <div>
            <label style={{ fontWeight: 800, display: 'block', marginBottom: '4px' }}>
              Why do you deserve this certificate?
            </label>
            <textarea
              rows={4}
              value={data.reason}
              onChange={(e) => {
                updateUserData({ reason: e.target.value });
                if (e.target.value.length > 5 && e.target.value.length % 12 === 0) {
                  setReasonRuleIndex((i) => (i + 1) % reasonRules.length);
                }
              }}
              placeholder="Explain your digital survival story..."
              style={{ width: '100%', padding: '10px', border: '3px solid #111' }}
            />
            <div style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: '#7c2d12', marginTop: '4px' }}>
              Current Rule: {reasonRules[reasonRuleIndex]} ({data.reason.length} chars)
            </div>
          </div>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px',
              background: '#dcfce7',
              border: '3px solid #111',
              cursor: 'pointer',
              fontWeight: 800,
            }}
          >
            <input
              type="checkbox"
              checked={data.confirmExist}
              onChange={(e) => updateUserData({ confirmExist: e.target.checked })}
            />
            <span>Confirm that you exist (Required for paperwork)</span>
          </label>
        </div>
      )}

      {/* Navigation & Submit */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '10px',
          marginTop: '22px',
          paddingTop: '16px',
          borderTop: '3px dashed #111',
        }}
      >
        <div style={{ display: 'flex', gap: '8px' }}>
          {section > 1 && (
            <button
              type="button"
              onClick={() => setSection((s) => (s === 3 ? 2 : 1))}
              style={{
                padding: '9px 14px',
                border: '3px solid #111',
                background: '#e5e7eb',
                fontWeight: 700,
              }}
            >
              ← Back
            </button>
          )}
          {section < 3 && (
            <button
              type="button"
              onClick={() => setSection((s) => (s === 1 ? 2 : 3))}
              style={{
                padding: '9px 14px',
                border: '3px solid #111',
                background: 'var(--ux-cyan)',
                fontWeight: 800,
              }}
            >
              Next Section →
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleGroutBharDenge}
          disabled={isPouringGrout}
          className={!isPouringGrout ? 'anim-grout-btn' : ''}
          style={{
            padding: '10px 16px',
            border: '4px solid #111',
            background: isPouringGrout
              ? '#9ca3af'
              : 'repeating-linear-gradient(135deg, #facc15, #facc15 10px, #f97316 10px, #f97316 20px)',
            color: '#111',
            fontFamily: 'var(--font-mono)',
            fontWeight: 900,
            fontSize: '0.92rem',
            boxShadow: '4px 4px 0px #111',
            cursor: isPouringGrout ? 'not-allowed' : 'pointer',
            textShadow: '0 1px 0 #fff',
          }}
        >
          {isPouringGrout ? 'POURING GROUT... 🧱' : 'GROUT BHAR DENGE 🧱'}
        </button>

        <ChaosButton
          type="submit"
          mode={state.demoMode ? 'normal' : 'mutating'}
          style={{
            padding: '12px 22px',
            background: 'var(--ux-green)',
            color: '#111',
            border: '3px solid #111',
            fontWeight: 900,
            fontSize: '1rem',
          }}
        >
          Submit Application →
        </ChaosButton>
      </div>
    </form>
  );
};
