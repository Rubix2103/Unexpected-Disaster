import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertOctagon, HelpCircle, Sparkles } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';
import { ANNOUNCEMENTS, TAGLINES, pickRandom } from '../utils/chaosEngine';
import { ChaosButton } from '../components/ChaosButton';
import { AchievementSystem } from '../components/AchievementSystem';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    setCurrentStage,
    completeStage,
    showPopup,
    showToast,
    addFrustration,
    triggerChaosEvent,
    startTour,
    openMiniGame,
  } = useChaos();
  const [failCardClicks, setFailCardClicks] = useState(0);

  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [taglineIdx, setTaglineIdx] = useState(0);
  const [preparing, setPreparing] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatReplies, setChatReplies] = useState<string[]>([
    'Agent Kevin: Welcome! I am currently crying. Estimated wait time: 47 years.',
  ]);
  const [stats, setStats] = useState({
    frustratedToday: 4829,
    unnecessaryClicks: 91420,
    abandonedForms: 1337,
    avgTimeWasted: '4m 19s',
    successfulFailures: 99.4,
  });

  useEffect(() => {
    setCurrentStage('home');
  }, [setCurrentStage]);

  // Rotate announcement banner & tagline
  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((i) => (i + 1) % ANNOUNCEMENTS.length);
      setTaglineIdx((i) => (i + 1) % TAGLINES.length);
      setStats((prev) => ({
        ...prev,
        frustratedToday: prev.frustratedToday + Math.floor(Math.random() * 5),
        unnecessaryClicks: prev.unnecessaryClicks + Math.floor(Math.random() * 19),
      }));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Delayed homepage popup (respects cooldown & Escape Chaos)
  useEffect(() => {
    if (state.escapeChaos || state.completedStages.includes('home')) return;
    const timer = setTimeout(() => {
      showPopup({
        title: 'Mandatory Pre-Continuation Inquiry',
        message: 'Before you continue, we need to know: Are you sure you want to continue?',
        style: 'win98',
        buttons: [
          {
            label: 'Yes',
            variant: 'win98',
            action: () => {
              showPopup(
                {
                  title: 'Follow-up Confirmation',
                  message: 'Interesting. Why are you so confident?',
                  style: 'neon',
                  buttons: [{ label: 'Let me in', variant: 'primary', action: () => {} }],
                },
                true
              );
            },
          },
          {
            label: 'No',
            variant: 'win98',
            action: () =>
              showToast({ message: 'Why did you open the website then?', type: 'info' }),
          },
          {
            label: 'Maybe',
            variant: 'win98',
            action: () => addFrustration(4, 'Indecisiveness penalized'),
          },
          {
            label: "I don't know",
            variant: 'win98',
            action: () => addFrustration(2),
          },
          {
            label: 'Why?',
            variant: 'win98',
            action: () =>
              showToast({
                title: 'Corporate Policy §404',
                message: 'Because 3 managers insisted on a modal before the fold.',
                type: 'warning',
              }),
          },
        ],
      });
    }, 2400);
    return () => clearTimeout(timer);
  }, [state.escapeChaos, state.completedStages, showPopup, showToast, addFrustration]);

  const handleStartJourney = () => {
    if (!state.demoMode && !state.escapeChaos && !preparing) {
      setPreparing(true);
      setTimeout(() => {
        setPreparing(false);
        completeStage('home');
        navigate('/login');
      }, 550);
      return;
    }
    completeStage('home');
    navigate('/login');
  };

  return (
    <div className="ux-container">
      {/* Rotating Announcement Banner */}
      <div
        style={{
          background: 'var(--ux-yellow)',
          color: '#111111',
          border: '4px solid #111111',
          padding: '10px 16px',
          fontFamily: 'var(--font-mono)',
          fontWeight: 800,
          fontSize: '0.88rem',
          marginBottom: '22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          boxShadow: '5px 5px 0px var(--ux-red)',
        }}
      >
        <span>📢 {ANNOUNCEMENTS[announcementIdx]}</span>
        <span className="ux-badge" style={{ background: '#FF0000', color: '#fff' }}>
          LIVE-ISH
        </span>
      </div>

      {/* Hero Section */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          alignItems: 'start',
          marginBottom: '36px',
        }}
      >
        <div
          className="brutal-card"
          style={{
            padding: '28px 24px',
            position: 'relative',
          }}
        >
          {/* Floating decorative badge */}
          <div
            className={!state.escapeChaos ? 'anim-float' : ''}
            style={{
              position: 'absolute',
              top: '-14px',
              right: '14px',
              background: 'var(--ux-red)',
              color: '#fff',
              border: '3px solid #111',
              padding: '4px 10px',
              fontFamily: 'var(--font-mono)',
              fontWeight: 800,
              fontSize: '0.75rem',
            }}
          >
            URGENT: PROVE YOU EXIST
          </div>

          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: 'var(--ux-purple)',
              fontWeight: 700,
              margin: '0 0 8px 0',
            }}
          >
            {TAGLINES[taglineIdx]}
          </p>

          <h1
            className={!state.escapeChaos ? 'anim-glitch' : ''}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              lineHeight: 1.05,
              margin: '0 0 14px 0',
              color: '#111111',
            }}
          >
            WELCOME TO UX.EXE
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.2rem',
              fontStyle: 'italic',
              margin: '0 0 22px 0',
              color: '#333',
            }}
          >
            &quot;An interface designed to make you question every decision you have ever
            made.&quot;
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <ChaosButton
              mode={state.demoMode ? 'normal' : 'mutating'}
              onAction={handleStartJourney}
              onMouseEnter={() => triggerChaosEvent('cta-hover')}
              style={{
                padding: '18px 28px',
                background: 'var(--ux-green)',
                color: '#111111',
                border: '4px solid #111111',
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                boxShadow: '7px 7px 0px var(--ux-pink)',
              }}
            >
              {preparing ? 'PREPARING TO PREPARE...' : 'APPLY FOR CERTIFICATE →'}
            </ChaosButton>

            <ChaosButton
              mode="decoy"
              decoyMessage="That button was purely decorative. Use the giant green one."
              style={{
                padding: '10px 14px',
                background: '#e5e7eb',
                color: '#111',
                border: '2px dashed #111',
                fontFamily: 'var(--font-chaos)',
                fontWeight: 700,
              }}
            >
              Skip Everything (Fake)
            </ChaosButton>
          </div>

          <p style={{ fontSize: '0.7rem', color: '#666', marginTop: '14px', marginBottom: 0 }}>
            * By hovering near this button you agree to 0 terms and mild psychological
            inconvenience.
          </p>

          <div
            style={{
              marginTop: '18px',
              paddingTop: '14px',
              borderTop: '2px dashed #cbd5e1',
            }}
          >
            <button
              type="button"
              onClick={startTour}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: '#111118',
                color: 'var(--ux-yellow)',
                border: '3px solid var(--ux-cyan)',
                boxShadow: '5px 5px 0px var(--ux-purple)',
                fontFamily: 'var(--font-display)',
                fontSize: '0.98rem',
                fontWeight: 900,
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div>🚌 START THE DISASTER TOUR</div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 400,
                  color: '#cbd5e1',
                  marginTop: '3px',
                }}
              >
                Experience 47 unnecessary decisions in approximately 2 minutes.
              </div>
            </button>
          </div>
        </div>

        {/* Right Column: Complicated Explanation + Floating Help */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div className="corporate-serif-card" style={{ padding: '22px' }}>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '1.35rem' }}>
              What is the Certificate of Digital Existence?
            </h2>
            <p style={{ margin: '0 0 10px 0', lineHeight: 1.55, fontSize: '0.96rem' }}>
              In an era of bots, cookies, and 14-step password resets, how do you truly know
              you survived clicking around today? Our 10-stage bureaucratic gauntlet issues
              an official, downloadable <strong>Certificate of Digital Existence</strong>.
            </p>
            <div
              style={{
                background: '#111',
                color: 'var(--ux-cyan)',
                padding: '8px 12px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
              }}
            >
              Designed by: 17 designers • 9 devs • 3 managers • 1 hallucinating AI
            </div>
          </div>

          <div
            className="win98-box"
            style={{ padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <HelpCircle size={22} color="#000080" />
              <div style={{ fontSize: '0.84rem' }}>
                <strong>Need Unhelpful Help?</strong>
                <div>Our assistant is currently confused.</div>
              </div>
            </div>
            <button
              type="button"
              className="win98-btn"
              onClick={() => {
                addFrustration(2);
                showToast({
                  title: 'Clippy.exe',
                  message: pickRandom([
                    'It looks like you are trying to use a website. Have you tried not?',
                    'Tip: Clicking ESCAPE CHAOS in the navbar calms the UI down.',
                    'Fun fact: Your progress is saved in LocalStorage.',
                  ]),
                  type: 'info',
                });
              }}
            >
              Ask Help
            </button>
          </div>
        </div>
      </section>

      {/* Live Absurd Statistics */}
      <section
        aria-label="Simulated Live Statistics"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '14px',
          marginBottom: '24px',
        }}
      >
        {[
          { label: 'Users Frustrated Today', val: stats.frustratedToday.toLocaleString(), color: 'var(--ux-pink)' },
          { label: 'Buttons Clicked Unnecessarily', val: stats.unnecessaryClicks.toLocaleString(), color: 'var(--ux-green)' },
          { label: 'Forms Abandoned', val: stats.abandonedForms.toLocaleString(), color: 'var(--ux-yellow)' },
          { label: 'Average Time Wasted', val: stats.avgTimeWasted, color: 'var(--ux-cyan)' },
          { label: 'Successful Failures', val: `${stats.successfulFailures}%`, color: 'var(--ux-orange)' },
        ].map((st) => (
          <div
            key={st.label}
            className="neon-card"
            onClick={() => {
              if (st.label === 'Successful Failures') {
                const next = failCardClicks + 1;
                setFailCardClicks(next);
                if (next >= 5) {
                  setFailCardClicks(0);
                  openMiniGame('reflex-test', 'secret');
                }
              }
            }}
            style={{
              padding: '14px',
              borderColor: st.color,
              cursor: st.label === 'Successful Failures' ? 'pointer' : 'default',
            }}
          >
            <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: '#cbd5e1' }}>
              {st.label}
            </div>
            <div
              style={{
                fontSize: '1.5rem',
                fontWeight: 900,
                fontFamily: 'var(--font-display)',
                color: st.color,
                marginTop: '4px',
              }}
            >
              {st.val}
            </div>
          </div>
        ))}
      </section>

      {/* Quick Stage Status */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '14px 18px',
          background: '#1e1b4b',
          border: '3px solid var(--ux-cyan)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.82rem',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={16} color="#39FF14" />
          Stages Completed: {state.completedStages.length}/6
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ux-yellow)' }}>
          <AlertOctagon size={16} />
          Press <code>Ctrl+Shift+D</code> for Judge Demo Panel
        </span>
      </div>

      <AchievementSystem />

      {/* Floating Fake Live Support Chat */}
      <div
        className="no-print"
        style={{
          position: 'fixed',
          bottom: '84px',
          right: '20px',
          zIndex: 700,
        }}
      >
        {!chatOpen ? (
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            style={{
              background: 'var(--ux-purple)',
              color: '#fff',
              border: '3px solid var(--ux-yellow)',
              boxShadow: '4px 4px 0px #111',
              padding: '10px 14px',
              fontFamily: 'var(--font-mono)',
              fontWeight: 800,
              fontSize: '0.78rem',
            }}
          >
            💬 Live Support (Unhelpful)
          </button>
        ) : (
          <div
            className="win98-box"
            style={{ width: '280px', maxWidth: 'calc(100vw - 40px)' }}
          >
            <div className="win98-titlebar">
              <span>Live Support (1/14,000 in queue)</span>
              <button
                type="button"
                className="win98-btn"
                style={{ padding: '1px 5px', fontSize: '0.7rem' }}
                onClick={() => setChatOpen(false)}
              >
                X
              </button>
            </div>
            <div style={{ padding: '10px', fontSize: '0.78rem' }}>
              <div
                style={{
                  background: '#fff',
                  border: '2px inset #808080',
                  padding: '8px',
                  maxHeight: '130px',
                  overflowY: 'auto',
                  marginBottom: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                {chatReplies.map((msg, idx) => (
                  <div key={idx}>{msg}</div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="win98-btn"
                  style={{ fontSize: '0.72rem', padding: '4px 8px' }}
                  onClick={() => {
                    addFrustration(2);
                    setChatReplies((r) => [
                      ...r,
                      'You: Help!',
                      'Agent Kevin: Have you tried clicking the giant green button?',
                    ]);
                  }}
                >
                  Ask for help
                </button>
                <button
                  type="button"
                  className="win98-btn"
                  style={{ fontSize: '0.72rem', padding: '4px 8px' }}
                  onClick={() => {
                    addFrustration(3);
                    setChatReplies((r) => [
                      ...r,
                      'You: Why is it like this?',
                      'Agent Kevin: 17 designers, 0 meetings. Good luck.',
                    ]);
                  }}
                >
                  Complain
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
