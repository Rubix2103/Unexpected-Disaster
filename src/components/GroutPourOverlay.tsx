import React from 'react';

interface GroutPourOverlayProps {
  active: boolean;
}

const SPLASH_PARTICLES = [
  { id: 1, left: '22%', top: '18%', tx: '-45px', ty: '-38px', size: 14, delay: '0.05s' },
  { id: 2, left: '38%', top: '12%', tx: '35px', ty: '-45px', size: 18, delay: '0.12s' },
  { id: 3, left: '54%', top: '22%', tx: '-28px', ty: '-52px', size: 12, delay: '0.08s' },
  { id: 4, left: '68%', top: '16%', tx: '52px', ty: '-30px', size: 16, delay: '0.18s' },
  { id: 5, left: '30%', top: '42%', tx: '-55px', ty: '-22px', size: 15, delay: '0.22s' },
  { id: 6, left: '62%', top: '46%', tx: '48px', ty: '-28px', size: 13, delay: '0.15s' },
  { id: 7, left: '46%', top: '60%', tx: '-34px', ty: '-35px', size: 17, delay: '0.25s' },
  { id: 8, left: '75%', top: '55%', tx: '38px', ty: '-40px', size: 11, delay: '0.1s' },
  { id: 9, left: '18%', top: '65%', tx: '-40px', ty: '-25px', size: 14, delay: '0.28s' },
  { id: 10, left: '50%', top: '30%', tx: '22px', ty: '-48px', size: 16, delay: '0.06s' },
];

export const GroutPourOverlay: React.FC<GroutPourOverlayProps> = ({ active }) => {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 40,
        overflow: 'visible',
      }}
    >
      {/* Thick Liquid Cement / Grout Sludge Filling the Form Fields */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          borderRadius: '2px',
          animation: 'grout-sludge-fill 3.2s ease-in-out forwards',
        }}
      >
        {/* Wavy Liquid Cement Top Edge */}
        <svg
          viewBox="0 0 600 40"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            top: -12,
            left: 0,
            width: '120%',
            height: '36px',
            animation: 'grout-wave-shift 0.7s ease-in-out infinite',
          }}
        >
          <path
            d="M0,20 Q50,0 100,20 T200,20 T300,20 T400,20 T500,20 T600,20 L600,40 L0,40 Z"
            fill="#7a8086"
          />
        </svg>

        {/* Main Thick Grey Cement Body with Texture & Gloss */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 25% 25%, #9ca3af 0%, #787f87 38%, #5b626a 78%, #474d54 100%)',
            backgroundImage: `
              radial-gradient(circle at 20% 30%, rgba(255,255,255,0.22) 0%, transparent 25%),
              radial-gradient(circle at 75% 60%, rgba(255,255,255,0.16) 0%, transparent 20%),
              radial-gradient(circle at 45% 80%, rgba(30,30,30,0.28) 0%, transparent 30%),
              repeating-radial-gradient(circle at 50% 50%, rgba(255,255,255,0.06) 0 2px, transparent 2px 14px),
              linear-gradient(160deg, #8b929a 0%, #6b727a 55%, #525860 100%)
            `,
            boxShadow: 'inset 0 8px 24px rgba(0,0,0,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              background: '#111',
              color: '#facc15',
              border: '3px solid #facc15',
              padding: '8px 16px',
              fontFamily: 'var(--font-mono)',
              fontWeight: 900,
              fontSize: 'clamp(0.85rem, 2.5vw, 1.15rem)',
              transform: 'rotate(-4deg)',
              boxShadow: '4px 4px 0 #000',
              textAlign: 'center',
            }}
          >
            ðŸ§± POURING GRADE-A GROUT... ðŸ§±
          </div>
        </div>
      </div>

      {/* Splash Droplets & Cement Particles */}
      {SPLASH_PARTICLES.map((p) => (
        <div
          key={p.id}
          style={
            {
              position: 'absolute',
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: '50% 45% 55% 40%',
              background: 'radial-gradient(circle at 30% 30%, #cbd5e1, #64748b 70%, #334155)',
              border: '1.5px solid #1e293b',
              '--tx': p.tx,
              '--ty': p.ty,
              animation: `grout-splash-pop 1.6s ease-out ${p.delay} forwards`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
