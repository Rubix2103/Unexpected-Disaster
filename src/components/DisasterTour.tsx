import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  X,
  ChevronRight,
  Terminal,
  Sparkles,
  Award,
  Download,
  Home as HomeIcon,
} from 'lucide-react';
import { useChaos } from '../hooks/useChaos';
import { ACHIEVEMENTS } from '../utils/achievements';
import { getFrustrationLevel } from '../utils/chaosEngine';

interface TourStageMeta {
  id: number;
  title: string;
  narration: string;
  summary: string;
  features: string[];
}

const TOUR_STAGES: TourStageMeta[] = [
  {
    id: 1,
    title: 'THE HOMEPAGE OF REGRET',
    narration: 'Your journey begins with a button that promises convenience. We apologize in advance.',
    summary: 'Demonstrates mutating CTA hover behavior, decoy buttons, unhelpful Clippy help, and absurd live stats.',
    features: ['Mutating Primary CTA', 'Fake Skip Decoy', 'Unhelpful Help Popup', 'Absurd Live Statistics'],
  },
  {
    id: 2,
    title: 'CAPTCHA HELL',
    narration: 'Please prove that you are human. Our system is not entirely convinced.',
    summary: 'Demonstrates a deliberately unfair CAPTCHA challenge, failure response, and automatic Mercy Mode.',
    features: ['Emotional Stability Check', 'Deliberate Failure Response', 'Audio/Meme Reaction', 'Mercy Mode Escape'],
  },
  {
    id: 3,
    title: 'THE EVIL FORM',
    narration: 'This form collects information that nobody needs, including information that you do not know.',
    summary: 'Demonstrates hex age inputs, an 1899 DOB picker, lying progress bar, and contradictory validation errors.',
    features: ['Multi-step Form', 'Hex Age & 1899 Picker', 'Lying Progress Bar', 'Absurd Validation'],
  },
  {
    id: 4,
    title: 'THE AUDIOVISUAL DISASTER',
    narration: 'At this point, the interface has developed a personality. Unfortunately, it is not a good one.',
    summary: 'Triggers a coordinated combo of Web Audio meme synths, floating meme stickers, and frustration spikes.',
    features: ['Web Audio Meme Synths', 'Floating Meme Images', 'Text Stickers', 'Coordinated Chaos Combo'],
  },
  {
    id: 5,
    title: 'THE FINANCIAL DAMAGE',
    narration: 'We accept all major currencies, including your patience.',
    summary: 'Demonstrates the ₹0.00 checkout with ₹999 waived fees, mock payment failure, and misleading confirmation.',
    features: ['₹0.00 Itemized Receipt', 'Mock Payment Failure', 'Misleading Confirmation', 'Payment Sound Effects'],
  },
  {
    id: 6,
    title: 'ACHIEVEMENTS AND CHAOS',
    narration: 'You have achieved absolutely nothing useful. We are proud of you.',
    summary: 'Reviews the achievement collection, frustration meter, hidden mini-games, and temporary demo previews.',
    features: ['Achievement Collection', 'Frustration Meter', 'Secret Achievements', 'Mini-Game Discoveries'],
  },
  {
    id: 7,
    title: 'THE FINAL CERTIFICATE',
    narration: 'After an unnecessary amount of effort, you are finally qualified to exist digitally.',
    summary: 'Previews the personalized Certificate of Digital Existence, stats summary, and tour completion options.',
    features: ['Certificate Preview', 'Personalized Stats', 'Downloadable Proof', 'Tour Summary'],
  },
];

export const DisasterTour: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    tourOpen,
    tourStage,
    tourPaused,
    tourSkippedStages,
    exitTour,
    pauseTour,
    resumeTour,
    goToTourStage,
    restartTour,
    completeTour,
    playSound,
    spawnMeme,
    triggerChaosEvent,
    showToast,
  } = useChaos();

  const [demoRunning, setDemoRunning] = useState(false);
  const [demoStep, setDemoStep] = useState(0);
  const [demoLog, setDemoLog] = useState<string[]>([]);
  const [demoFrustrationPreview, setDemoFrustrationPreview] = useState(18);
  const timersRef = useRef<number[]>([]);
  const completedCalledRef = useRef(false);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    if (!tourOpen) {
      clearTimers();
      completedCalledRef.current = false;
      return;
    }
    clearTimers();
    if (tourStage === 6 && !completedCalledRef.current) {
      completedCalledRef.current = true;
      completeTour();
      triggerChaosEvent('certificate-generated', true);
    }
  }, [tourOpen, tourStage, completeTour, triggerChaosEvent]);

  const resetDemoView = () => {
    clearTimers();
    setDemoRunning(false);
    setDemoStep(0);
    setDemoLog([]);
  };

  const handleExit = () => {
    resetDemoView();
    exitTour();
  };

  const handleRestart = () => {
    resetDemoView();
    completedCalledRef.current = false;
    restartTour();
  };

  const handleAdvance = (nextIndex: number, skipped: boolean) => {
    resetDemoView();
    goToTourStage(nextIndex, skipped);
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  if (!tourOpen) return null;

  const currentMeta = TOUR_STAGES[tourStage] || TOUR_STAGES[0];
  const progressPercent = Math.round(((tourStage + 1) / TOUR_STAGES.length) * 100);

  const scheduleStep = (delayMs: number, fn: () => void) => {
    const id = window.setTimeout(fn, delayMs);
    timersRef.current.push(id);
  };

  const runStageDemo = () => {
    clearTimers();
    setDemoRunning(true);
    setDemoStep(1);
    setDemoLog([]);

    if (tourStage === 0) {
      setDemoLog(['[DEMO] Highlighting Primary CTA: "APPLY FOR CERTIFICATE →"']);
      playSound('click-normal', true);

      scheduleStep(900, () => {
        setDemoStep(2);
        setDemoLog((l) => [...l, '[DEMO] Hovering CTA → Label mutated to "ARE YOU SURE? (PROCEEDING TO REGRET)"']);
        playSound('faaah', true);
      });
      scheduleStep(1900, () => {
        setDemoStep(3);
        setDemoLog((l) => [...l, '[DEMO] Triggering Fake Skip → "That button was purely decorative."']);
        playSound('decoy-click', true);
      });
      scheduleStep(2900, () => {
        setDemoStep(4);
        setDemoLog((l) => [...l, '[DEMO] Clippy.exe says: "Have you tried not using this website?"']);
        spawnMeme('cta-hover', undefined, true);
      });
      scheduleStep(3900, () => {
        setDemoStep(5);
        setDemoLog((l) => [...l, '[DEMO] Highlighting Live Stats: 14,829 Users Frustrated Today.']);
        setDemoRunning(false);
      });
    } else if (tourStage === 1) {
      setDemoLog(['[DEMO] Loading UX-CAPTCHA v9.0 (Unfair Edition)...']);
      playSound('popup-appear', true);

      scheduleStep(1000, () => {
        setDemoStep(2);
        setDemoLog((l) => [...l, '[DEMO] Judge selects "Unplugged Bread" (Toaster).']);
      });
      scheduleStep(2000, () => {
        setDemoStep(3);
        setDemoLog((l) => [
          ...l,
          '[DEMO FAIL] "A toaster is not emotionally stable." (Isolated demo — real stats untouched)',
        ]);
        playSound('captcha-failure', true);
        spawnMeme('captcha-failure', undefined, true);
      });
      scheduleStep(3300, () => {
        setDemoStep(4);
        setDemoLog((l) => [...l, '[DEMO] Mercy Mode Activated! Verification bypassed safely.']);
        playSound('achievement-unlocked', true);
        setDemoRunning(false);
      });
    } else if (tourStage === 2) {
      setDemoLog(['[DEMO] Auto-filling Identity Crisis: Age = 0x19 (Hexadecimal), DOB = Jan-ish 1899']);
      playSound('click-5', true);

      scheduleStep(1100, () => {
        setDemoStep(2);
        setDemoLog((l) => [...l, '[DEMO] Progress bar jumped: 3% → 101% (Overqualified) → 14%']);
      });
      scheduleStep(2200, () => {
        setDemoStep(3);
        setDemoLog((l) => [
          ...l,
          '[DEMO VALIDATION ERROR] "Your name appears too normal. Also essay must be >=500 and <=20 chars."',
        ]);
        playSound('form-submit', true);
        spawnMeme('form-submit', undefined, true);
      });
      scheduleStep(3300, () => {
        setDemoStep(4);
        setDemoLog((l) => [...l, '[DEMO] Form bypassed without manual typing!']);
        setDemoRunning(false);
      });
    } else if (tourStage === 3) {
      setDemoLog(['[DEMO] Launching coordinated audiovisual disaster...']);
      setDemoFrustrationPreview(45);
      triggerChaosEvent('sound-combo', true);

      scheduleStep(1100, () => {
        setDemoStep(2);
        setDemoFrustrationPreview(78);
        setDemoLog((l) => [...l, '[DEMO] Spawning floating meme stickers & escalating synth patches...']);
        spawnMeme('random', undefined, true);
        playSound('vine-boom', true);
      });
      scheduleStep(2300, () => {
        setDemoStep(3);
        setDemoFrustrationPreview(100);
        setDemoLog((l) => [...l, '[DEMO] Demo Frustration Meter reached 100% (CERTIFIED DISASTER)!']);
        spawnMeme('legendary', undefined, true);
        setDemoRunning(false);
      });
    } else if (tourStage === 4) {
      setDemoLog(['[DEMO] Generating ₹0.00 invoice (Convenience Fee ₹999.00 waived)...']);
      playSound('cash-register', true);

      scheduleStep(1100, () => {
        setDemoStep(2);
        setDemoLog((l) => [...l, '[DEMO] Attempting "Pay with Exposure"...']);
      });
      scheduleStep(2100, () => {
        setDemoStep(3);
        setDemoLog((l) => [...l, '[DEMO PAYMENT FAILED] "Exposure is not accepted by our servers."']);
        playSound('payment-failure', true);
        spawnMeme('submission-failed', undefined, true);
      });
      scheduleStep(3300, () => {
        setDemoStep(4);
        setDemoLog((l) => [...l, '[DEMO CONFIRMED] "₹0.00 Paid with Regret. Thank you for nothing."']);
        playSound('payment-success', true);
        setDemoRunning(false);
      });
    } else if (tourStage === 5) {
      setDemoLog(['[DEMO] Inspecting Achievements, Frustration & Hidden Mini-Games...']);
      playSound('click-normal', true);

      scheduleStep(1200, () => {
        setDemoStep(2);
        setDemoLog((l) => [
          ...l,
          `[STATS] Real Achievements: ${state.achievements.length}/${ACHIEVEMENTS.length} | Mini-Games Discovered: ${state.miniGameStats.discoveredGames.length}/4`,
        ]);
      });
      scheduleStep(2300, () => {
        setDemoStep(3);
        setDemoLog((l) => [
          ...l,
          '[DEMO ACHIEVEMENT] Preview toast fired! (Real achievement list not mutated.)',
        ]);
        playSound('achievement-unlocked', true);
        showToast({
          title: '[DEMO] Achievement Preview',
          message: '🏆 Professional Suffering (Demo Only — unlock real ones by playing!)',
          type: 'achievement',
        });
        setDemoRunning(false);
      });
    } else {
      setDemoLog(['[DEMO] Certificate preview ready!']);
      playSound('certificate-generated', true);
      setDemoRunning(false);
    }
  };

  const renderLiveDemoArea = () => {
    switch (tourStage) {
      case 0:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
              <div
                style={{
                  padding: '10px 16px',
                  background: 'var(--ux-green)',
                  color: '#111',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  border: demoStep === 1 || demoStep === 2 ? '4px solid #FFFF00' : '3px solid #111',
                  boxShadow: demoStep === 1 || demoStep === 2 ? '0 0 14px #FFFF00' : '4px 4px 0 #FF00A8',
                  fontSize: '0.85rem',
                }}
              >
                {demoStep >= 2 ? 'PROCEEDING TO REGRET...' : 'APPLY FOR CERTIFICATE →'}
              </div>
              <div
                style={{
                  padding: '8px 12px',
                  background: '#e5e7eb',
                  color: '#111',
                  border: demoStep === 3 ? '3px solid #FF0000' : '2px dashed #111',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                }}
              >
                Skip Everything (Fake)
              </div>
              <div
                style={{
                  padding: '8px 12px',
                  background: '#c0c0c0',
                  color: '#111',
                  border: demoStep === 4 ? '3px solid #00FFFF' : '2px solid #555',
                  fontSize: '0.78rem',
                }}
              >
                Clippy.exe: {demoStep >= 4 ? '"Try not using it."' : 'Ready to confuse'}
              </div>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '8px',
                border: demoStep === 5 ? '2px solid var(--ux-cyan)' : '1px solid #333',
                padding: '8px',
                background: '#0a0a12',
              }}
            >
              <div>
                <div style={{ color: '#aaa', fontSize: '0.7rem' }}>Users Frustrated Today</div>
                <div style={{ color: 'var(--ux-pink)', fontWeight: 800 }}>14,829</div>
              </div>
              <div>
                <div style={{ color: '#aaa', fontSize: '0.7rem' }}>Successful Failures</div>
                <div style={{ color: 'var(--ux-orange)', fontWeight: 800 }}>99.4%</div>
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontWeight: 700, color: 'var(--ux-yellow)' }}>
              UX-CAPTCHA v9.0 (Isolated Demo): Select Emotionally Stable Items
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {['🪨 A Rock', '🍞 Unplugged Bread', '🌵 Stoic Cactus'].map((item, idx) => (
                <div
                  key={item}
                  style={{
                    padding: '8px 12px',
                    border:
                      idx === 1 && demoStep >= 2
                        ? '2px solid #FF0000'
                        : demoStep >= 4
                        ? '2px solid #39FF14'
                        : '1px solid #555',
                    background: '#111827',
                    fontSize: '0.8rem',
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
            <div style={{ fontSize: '0.78rem', color: demoStep >= 4 ? '#39FF14' : '#f87171' }}>
              {demoStep === 0 && 'Click DEMONSTRATE to watch a simulated failure + Mercy Mode.'}
              {demoStep === 3 && '❌ Simulated Failure: A toaster is not emotionally stable.'}
              {demoStep >= 4 && '✅ Mercy Mode Unlocked! Judge is never trapped.'}
            </div>
          </div>
        );

      case 2:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Lying Progress Bar:</span>
              <strong style={{ color: 'var(--ux-yellow)' }}>
                {demoStep === 0 ? '3%' : demoStep === 1 ? '101% (Overqualified)' : '14% (Almost Done)'}
              </strong>
            </div>
            <div style={{ height: '12px', background: '#000', border: '1px solid #fff' }}>
              <div
                style={{
                  width: demoStep === 0 ? '3%' : demoStep === 1 ? '100%' : '14%',
                  height: '100%',
                  background: demoStep === 1 ? '#FF00A8' : '#00FFFF',
                  transition: 'width 0.35s ease',
                }}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.76rem' }}>
              <div style={{ background: '#111827', padding: '6px', border: '1px solid #444' }}>
                Age (Hex): <code>0x19</code>
              </div>
              <div style={{ background: '#111827', padding: '6px', border: '1px solid #444' }}>
                DOB: <code>Jan-ish 1899</code>
              </div>
            </div>
            {demoStep >= 3 && (
              <div style={{ color: '#f87171', fontSize: '0.76rem' }}>
                ⚠ Validation Error: Your name appears too normal.
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span>Demo Frustration Preview:</span>
              <strong style={{ color: 'var(--ux-pink)' }}>{demoFrustrationPreview}%</strong>
            </div>
            <div style={{ height: '14px', background: '#000', border: '2px solid #fff' }}>
              <div
                style={{
                  width: `${demoFrustrationPreview}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #39FF14, #FFFF00, #FF0000)',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => triggerChaosEvent('sound-combo', true)}
                style={{
                  background: 'var(--ux-purple)',
                  color: '#fff',
                  border: '2px solid #fff',
                  padding: '6px 10px',
                  fontSize: '0.75rem',
                }}
              >
                🔊 Fire Sound Combo
              </button>
              <button
                type="button"
                onClick={() => spawnMeme('random', undefined, true)}
                style={{
                  background: '#111827',
                  color: 'var(--ux-green)',
                  border: '2px solid var(--ux-green)',
                  padding: '6px 10px',
                  fontSize: '0.75rem',
                }}
              >
                🎭 Spawn Meme Sticker
              </button>
            </div>
          </div>
        );

      case 4:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.78rem' }}>
            <div style={{ background: '#0a0a12', padding: '10px', border: '1px solid #444' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Base Fee</span>
                <span>₹0.00</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#aaa' }}>
                <span>Convenience Fee (Waived)</span>
                <span>₹999.00 / -₹999.00</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderTop: '1px dashed #555',
                  marginTop: '6px',
                  paddingTop: '6px',
                  fontWeight: 800,
                  color: 'var(--ux-green)',
                }}
              >
                <span>TOTAL DUE (MOCK)</span>
                <span>₹0.00</span>
              </div>
            </div>
            <div style={{ color: demoStep >= 4 ? '#39FF14' : demoStep === 3 ? '#f87171' : '#ccc' }}>
              {demoStep === 3
                ? '❌ Mock Payment Failed: Exposure is not legal tender.'
                : demoStep >= 4
                ? '✅ Mock Confirmed: ₹0.00 Paid with Regret.'
                : 'Uses mock payment data only — zero real financial inputs.'}
            </div>
          </div>
        );

      case 5: {
        const level = getFrustrationLevel(state.frustration);
        return (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px' }}>
            <div style={{ background: '#0a0a12', padding: '8px', border: '1px solid var(--ux-cyan)' }}>
              <div style={{ fontSize: '0.7rem', color: '#aaa' }}>Real Frustration</div>
              <div style={{ fontWeight: 800, color: 'var(--ux-yellow)' }}>
                {state.frustration}% ({level.label})
              </div>
            </div>
            <div style={{ background: '#0a0a12', padding: '8px', border: '1px solid var(--ux-green)' }}>
              <div style={{ fontSize: '0.7rem', color: '#aaa' }}>Real Achievements</div>
              <div style={{ fontWeight: 800, color: 'var(--ux-green)' }}>
                {state.achievements.length} / {ACHIEVEMENTS.length}
              </div>
            </div>
            <div style={{ background: '#0a0a12', padding: '8px', border: '1px solid var(--ux-pink)' }}>
              <div style={{ fontSize: '0.7rem', color: '#aaa' }}>Mini-Games Found</div>
              <div style={{ fontWeight: 800, color: 'var(--ux-pink)' }}>
                {state.miniGameStats.discoveredGames.length} / 4
              </div>
            </div>
          </div>
        );
      }

      case 6:
      default:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              style={{
                background: '#fffdf2',
                color: '#111',
                border: '4px double #111',
                padding: '12px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 900 }}>
                CONGRATULATIONS. YOU HAVE SURVIVED UX.exe.
              </div>
              <div style={{ fontSize: '0.78rem', marginTop: '4px' }}>
                Recipient: <strong>{state.userData.fullName || state.userData.username || 'Distinguished Judge'}</strong> | ID:{' '}
                <code>{state.certificateId}</code>
              </div>
              <div style={{ fontSize: '0.74rem', marginTop: '4px', color: '#444' }}>
                Stages Skipped: {tourSkippedStages.length} | Achievements: {state.achievements.length}/{ACHIEVEMENTS.length}
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button
                type="button"
                onClick={handleExit}
                style={{
                  background: '#222',
                  color: '#fff',
                  border: '2px solid #666',
                  padding: '7px 12px',
                  fontSize: '0.78rem',
                }}
              >
                Explore Freely
              </button>
              <button
                type="button"
                onClick={handleRestart}
                style={{
                  background: '#1e293b',
                  color: 'var(--ux-cyan)',
                  border: '2px solid var(--ux-cyan)',
                  padding: '7px 12px',
                  fontSize: '0.78rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <RotateCcw size={13} /> Restart Tour
              </button>
              <button
                type="button"
                onClick={() => {
                  handleExit();
                  navigate('/certificate');
                }}
                style={{
                  background: 'var(--ux-green)',
                  color: '#111',
                  border: '2px solid #111',
                  padding: '7px 12px',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <Download size={13} /> Download Certificate
              </button>
              <button
                type="button"
                onClick={() => {
                  handleExit();
                  navigate('/');
                }}
                style={{
                  background: 'var(--ux-yellow)',
                  color: '#111',
                  border: '2px solid #111',
                  padding: '7px 12px',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <HomeIcon size={13} /> Return Home
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className="no-print"
      role="dialog"
      aria-modal="true"
      aria-label="The Official UX.exe Disaster Tour"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1100,
        background: 'rgba(6, 6, 12, 0.85)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px',
      }}
    >
      <div
        style={{
          width: '680px',
          maxWidth: 'calc(100vw - 24px)',
          maxHeight: 'calc(100vh - 24px)',
          overflowY: 'auto',
          background: '#0d0d16',
          color: '#f8fafc',
          border: '4px solid var(--ux-green)',
          boxShadow: '10px 10px 0px var(--ux-pink)',
          fontFamily: 'var(--font-mono)',
          padding: '20px',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            borderBottom: '2px dashed var(--ux-cyan)',
            paddingBottom: '10px',
            marginBottom: '14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Terminal size={18} color="#39FF14" />
            <div>
              <div style={{ color: 'var(--ux-green)', fontWeight: 900, fontSize: '0.92rem' }}>
                UX.exe OFFICIAL DEMONSTRATION
              </div>
              <div style={{ color: '#94a3b8', fontSize: '0.72rem' }}>
                THE OFFICIAL UX.exe DISASTER TOUR • Isolated Demo Mode
              </div>
            </div>
          </div>
          <button
            type="button"
            aria-label="Exit Disaster Tour"
            onClick={handleExit}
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

        {/* Stage & Progress */}
        <div style={{ marginBottom: '14px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '6px',
              fontSize: '0.78rem',
            }}
          >
            <span style={{ color: 'var(--ux-yellow)', fontWeight: 800 }}>
              STAGE {tourStage + 1}/{TOUR_STAGES.length} {tourPaused ? '(PAUSED)' : ''}
            </span>
            <span style={{ color: 'var(--ux-cyan)' }}>{progressPercent}% Complete</span>
          </div>
          <div style={{ width: '100%', height: '10px', background: '#000', border: '2px solid #fff' }}>
            <div
              style={{
                width: `${progressPercent}%`,
                height: '100%',
                background: 'linear-gradient(90deg, var(--ux-green), var(--ux-cyan))',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>

        {/* Title & Narration */}
        <h2
          style={{
            margin: '0 0 8px 0',
            fontFamily: 'var(--font-display)',
            color: 'var(--ux-yellow)',
            fontSize: '1.35rem',
          }}
        >
          {currentMeta.title}
        </h2>

        <blockquote
          style={{
            margin: '0 0 10px 0',
            padding: '10px 12px',
            background: '#161624',
            borderLeft: '4px solid var(--ux-pink)',
            fontStyle: 'italic',
            color: '#e2e8f0',
            fontSize: '0.88rem',
          }}
        >
          &ldquo;{currentMeta.narration}&rdquo;
        </blockquote>

        <p style={{ margin: '0 0 12px 0', fontSize: '0.8rem', color: '#cbd5e1' }}>
          {currentMeta.summary}
        </p>

        {/* Feature Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
          {currentMeta.features.map((feat) => (
            <span
              key={feat}
              style={{
                fontSize: '0.7rem',
                padding: '3px 8px',
                background: '#1e293b',
                border: '1px solid #475569',
                color: 'var(--ux-cyan)',
              }}
            >
              <Sparkles size={10} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
              {feat}
            </span>
          ))}
        </div>

        {/* Live Demonstration Area */}
        <div
          style={{
            background: '#13131f',
            border: '2px solid var(--ux-cyan)',
            padding: '14px',
            marginBottom: '14px',
          }}
        >
          <div
            style={{
              fontSize: '0.72rem',
              color: 'var(--ux-cyan)',
              fontWeight: 800,
              marginBottom: '8px',
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <span>LIVE DEMONSTRATION AREA</span>
            {demoRunning && <span style={{ color: 'var(--ux-yellow)' }}>RUNNING...</span>}
          </div>

          {renderLiveDemoArea()}

          {demoLog.length > 0 && (
            <div
              style={{
                marginTop: '10px',
                padding: '8px',
                background: '#05050a',
                border: '1px dashed #334155',
                fontSize: '0.72rem',
                color: '#86efac',
                display: 'flex',
                flexDirection: 'column',
                gap: '3px',
              }}
            >
              {demoLog.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Action Controls */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {tourStage < 6 && (
              <button
                type="button"
                onClick={runStageDemo}
                disabled={demoRunning || tourPaused}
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
                  opacity: demoRunning || tourPaused ? 0.6 : 1,
                }}
              >
                <Play size={14} /> DEMONSTRATE
              </button>
            )}

            <button
              type="button"
              onClick={tourPaused ? resumeTour : pauseTour}
              style={{
                background: '#1e293b',
                color: '#fff',
                border: '2px solid #64748b',
                padding: '8px 12px',
                fontSize: '0.78rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              {tourPaused ? <Play size={13} /> : <Pause size={13} />}
              {tourPaused ? 'RESUME' : 'PAUSE'}
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {tourStage < 6 && (
              <>
                <button
                  type="button"
                  onClick={() => handleAdvance(tourStage + 1, true)}
                  style={{
                    background: '#222',
                    color: '#cbd5e1',
                    border: '2px dashed #666',
                    padding: '8px 12px',
                    fontSize: '0.76rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <SkipForward size={13} /> SKIP THIS NONSENSE
                </button>
                <button
                  type="button"
                  onClick={() => handleAdvance(tourStage + 1, false)}
                  style={{
                    background: 'var(--ux-green)',
                    color: '#111',
                    border: '2px solid #111',
                    padding: '8px 16px',
                    fontWeight: 900,
                    fontSize: '0.82rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  CONTINUE <ChevronRight size={15} />
                </button>
              </>
            )}

            {tourStage === 6 && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: 'var(--ux-yellow)', fontSize: '0.78rem' }}>
                <Award size={15} /> Tour Complete!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
