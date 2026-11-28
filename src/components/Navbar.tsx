import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlert, Volume2, VolumeX, Wrench, ChevronDown } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';
import { FrustrationMeter } from './FrustrationMeter';

const SERVICES_SUBMENU = [
  { label: 'Bureaucratize My Day', action: 'We have added 47 imaginary forms to your queue.' },
  { label: 'Emotional Tax Audit', action: 'You owe ₹0.00 plus 14 minutes of mild regret.' },
  { label: 'Cloud-Based Confusion', action: 'Your confusion is now synced across 0 devices.' },
  { label: 'Go to Application →', route: '/application' },
];

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    registerClick,
    addFrustration,
    showPopup,
    showToast,
    toggleEscapeChaos,
    toggleSecretChaosMode,
    updateSettings,
    incrementUnnecessaryVisits,
  } = useChaos();

  const [logoClicks, setLogoClicks] = useState(0);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const chaosActive = !state.escapeChaos && !state.settings.accessibilityMode && !state.demoMode;

  const handleLogoClick = () => {
    registerClick();
    const next = logoClicks + 1;
    setLogoClicks(next);
    if (next === 5) {
      setLogoClicks(0);
      toggleSecretChaosMode();
    } else if (next >= 3) {
      showToast({
        message: `Stop poking the logo (${5 - next} more for regret).`,
        type: 'info',
      });
    }
    navigate('/');
  };

  const handleAbout = () => {
    registerClick();
    incrementUnnecessaryVisits();
    showPopup(
      {
        title: 'About UX.exe',
        message:
          'UX.exe was built by 17 designers, 9 developers, 3 managers, and 1 hallucinating AI who never held a single meeting. Our mission: prove you exist, inefficiently.',
        style: 'brutal',
        buttons: [
          {
            label: 'That explains everything',
            variant: 'primary',
            action: () => {},
          },
          {
            label: 'I want a refund',
            variant: 'danger',
            action: () => addFrustration(4, 'Refund request denied'),
          },
        ],
      },
      true
    );
  };

  const handleSupport = () => {
    registerClick();
    incrementUnnecessaryVisits();
    showPopup(
      {
        title: 'Support Desk (Unattended)',
        message:
          'To speak to Support, please prove you are not a toaster. Actually, our support team is currently stuck on our own CAPTCHA.',
        style: 'win98',
        buttons: [
          {
            label: 'Go to CAPTCHA',
            variant: 'win98',
            action: () => navigate('/verification'),
          },
          {
            label: 'Suffer silently',
            variant: 'win98',
            action: () => addFrustration(3),
          },
        ],
      },
      true
    );
  };

  return (
    <header
      className="no-print"
      style={{
        backgroundColor: '#111111',
        borderBottom: '5px solid var(--ux-pink)',
        padding: '12px 18px',
        position: 'sticky',
        top: 0,
        zIndex: 500,
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
        }}
      >
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            type="button"
            onClick={handleLogoClick}
            aria-label="UX.exe Home Logo"
            style={{
              background: 'var(--ux-yellow)',
              color: '#111111',
              border: '3px solid var(--ux-green)',
              padding: '6px 12px',
              fontFamily: 'var(--font-display)',
              fontSize: '1.25rem',
              boxShadow: '4px 4px 0px var(--ux-cyan)',
              transform: chaosActive ? 'rotate(-2deg)' : 'none',
            }}
          >
            UX.exe
          </button>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'var(--ux-cyan)',
              display: 'none',
            }}
            className="ux-tagline-desktop"
          >
            v0.0.404-beta
          </span>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Primary Chaotic Navigation"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <Link
            to="/"
            onClick={() => {
              registerClick();
              if (chaosActive && Math.random() < 0.35) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            onMouseEnter={() => setHoveredItem('home')}
            onMouseLeave={() => setHoveredItem(null)}
            style={{
              padding: '6px 11px',
              background: '#222',
              border: '2px solid var(--ux-green)',
              color: 'var(--ux-green)',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '0.85rem',
              transform:
                chaosActive && hoveredItem === 'home' ? 'translateY(-3px)' : 'none',
            }}
          >
            {chaosActive && hoveredItem === 'home' ? 'Home?' : 'Home'}
          </Link>

          <button
            type="button"
            onClick={handleAbout}
            onMouseEnter={() => setHoveredItem('about')}
            onMouseLeave={() => setHoveredItem(null)}
            style={{
              padding: '6px 11px',
              background: '#fff',
              color: '#111',
              border: '2px dotted var(--ux-pink)',
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: '0.88rem',
              transform:
                chaosActive && hoveredItem === 'about' ? 'translateX(4px)' : 'none',
            }}
          >
            {chaosActive && hoveredItem === 'about' ? 'Why?' : 'About'}
          </button>

          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => {
                registerClick();
                setServicesOpen((o) => !o);
              }}
              style={{
                padding: '6px 11px',
                background: 'var(--ux-purple)',
                color: '#fff',
                border: '2px solid var(--ux-yellow)',
                fontWeight: 700,
                fontSize: '0.85rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              Services <ChevronDown size={14} />
            </button>
            {servicesOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '110%',
                  left: 0,
                  minWidth: '230px',
                  background: '#111111',
                  border: '3px solid var(--ux-cyan)',
                  boxShadow: '6px 6px 0px var(--ux-pink)',
                  zIndex: 600,
                  padding: '6px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                {SERVICES_SUBMENU.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      registerClick();
                      setServicesOpen(false);
                      if (item.route) {
                        navigate(item.route);
                      } else if (item.action) {
                        incrementUnnecessaryVisits();
                        showToast({ message: item.action, type: 'info' });
                      }
                    }}
                    style={{
                      textAlign: 'left',
                      background: '#222',
                      color: '#fff',
                      border: '1px solid #444',
                      padding: '8px 10px',
                      fontSize: '0.8rem',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleSupport}
            style={{
              padding: '6px 11px',
              background: 'var(--ux-orange)',
              color: '#111',
              border: '2px solid #fff',
              fontFamily: 'var(--font-chaos)',
              fontWeight: 700,
              fontSize: '0.88rem',
            }}
          >
            Support
          </button>

          <Link
            to="/login"
            onClick={() => registerClick()}
            onMouseEnter={() => setHoveredItem('login')}
            onMouseLeave={() => setHoveredItem(null)}
            style={{
              padding: '6px 12px',
              background: 'var(--ux-cyan)',
              color: '#111',
              border: '2px solid #111',
              textDecoration: 'none',
              fontWeight: 800,
              fontSize: '0.85rem',
            }}
          >
            {chaosActive && hoveredItem === 'login' ? 'Prove It' : 'Login'}
          </Link>

          <Link
            to="/settings"
            onClick={() => {
              registerClick();
              incrementUnnecessaryVisits();
            }}
            onMouseEnter={() => setHoveredItem('settings')}
            onMouseLeave={() => setHoveredItem(null)}
            style={{
              padding: '6px 10px',
              background: 'var(--ux-win98)',
              color: '#000',
              border: '2px outset #fff',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '0.82rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <Wrench size={13} /> {chaosActive && hoveredItem === 'settings' ? 'Regrets' : 'Settings'}
          </Link>
        </nav>

        {/* Right Controls: Sound + Escape Chaos + Frustration Meter */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <button
            type="button"
            aria-label={state.settings.muted ? 'Unmute sounds' : 'Mute sounds'}
            onClick={() => updateSettings({ muted: !state.settings.muted })}
            style={{
              background: '#222',
              color: '#fff',
              border: '2px solid #666',
              padding: '7px',
              display: 'flex',
              alignItems: 'center',
            }}
            title={state.settings.muted ? 'Unmute sounds' : 'Mute sounds'}
          >
            {state.settings.muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          <button
            type="button"
            onClick={toggleEscapeChaos}
            style={{
              padding: '7px 12px',
              background: state.escapeChaos ? 'var(--ux-green)' : '#FF0000',
              color: state.escapeChaos ? '#111111' : '#FFFFFF',
              border: '2px solid #FFFFFF',
              fontFamily: 'var(--font-mono)',
              fontWeight: 800,
              fontSize: '0.75rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
            title="Freeze moving buttons and silence popups"
          >
            <ShieldAlert size={15} />
            {state.escapeChaos ? 'CHAOS ESCAPED' : 'ESCAPE CHAOS'}
          </button>

          <FrustrationMeter />
        </div>
      </div>
    </header>
  );
};
