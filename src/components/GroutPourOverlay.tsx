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
            🧱 POURING GRADE-A GROUT... 🧱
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

      {/* Cartoon Cement Mixer Truck Driving Across Top of Form */}
      <div
        style={{
          position: 'absolute',
          top: '-82px',
          left: '10%',
          width: 'min(270px, 78vw)',
          zIndex: 50,
          animation: 'grout-truck-drive 3.2s cubic-bezier(0.22, 0.8, 0.36, 1) forwards',
        }}
      >
        {/* Pouring Cement Stream from Chute into Form */}
        <div
          style={{
            position: 'absolute',
            right: '-14px',
            top: '56px',
            width: '24px',
            height: '130px',
            transformOrigin: 'top center',
            animation: 'grout-stream-flow 3.2s ease-in-out forwards',
            zIndex: 1,
          }}
        >
          <svg viewBox="0 0 28 130" width="28" height="130" style={{ overflow: 'visible' }}>
            <path
              d="M8,0 C4,35 18,65 10,130 L22,130 C26,75 16,35 18,0 Z"
              fill="#7b828a"
              stroke="#374151"
              strokeWidth="2"
            />
            <circle cx="6" cy="95" r="4" fill="#9ca3af" />
            <circle cx="24" cy="112" r="5" fill="#6b7280" />
            <circle cx="14" cy="126" r="6" fill="#9ca3af" />
          </svg>
        </div>

        {/* Extending Chute */}
        <div
          style={{
            position: 'absolute',
            right: '-24px',
            top: '42px',
            width: '44px',
            height: '14px',
            background: '#f59e0b',
            border: '2.5px solid #111',
            borderRadius: '4px',
            transformOrigin: 'left center',
            animation: 'grout-chute-extend 3.2s ease-in-out forwards',
            zIndex: 2,
          }}
        />

        {/* Cartoon Cement Truck SVG */}
        <svg viewBox="0 0 260 110" width="100%" style={{ filter: 'drop-shadow(4px 4px 0px #111)' }}>
          {/* Chassis */}
          <rect x="18" y="72" width="215" height="16" rx="4" fill="#1e293b" stroke="#111" strokeWidth="3" />

          {/* Truck Cab (Left/Front) */}
          <path
            d="M22,72 L22,36 L58,36 L74,52 L74,72 Z"
            fill="#facc15"
            stroke="#111"
            strokeWidth="3.5"
          />
          {/* Windshield */}
          <path d="M28,42 L54,42 L65,53 L28,53 Z" fill="#38bdf8" stroke="#111" strokeWidth="2.5" />
          {/* Headlight */}
          <rect x="16" y="58" width="7" height="9" rx="2" fill="#fef08a" stroke="#111" strokeWidth="2" />
          {/* Funny Cab Text */}
          <text
            x="47"
            y="67"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="900"
            fill="#111"
            fontFamily="monospace"
          >
            GROUT
          </text>

          {/* Rotating Cement Mixer Drum */}
          <g style={{ transformOrigin: '148px 46px', animation: 'grout-drum-spin 0.65s linear infinite' }}>
            <ellipse cx="148" cy="46" rx="58" ry="30" fill="#e2e8f0" stroke="#111" strokeWidth="3.5" />
            {/* Hazard Stripes on Drum */}
            <path d="M112,23 L126,20 L114,71 L100,67 Z" fill="#f97316" stroke="#111" strokeWidth="1.5" />
            <path d="M142,16 L158,16 L146,76 L130,76 Z" fill="#111" />
            <path d="M174,20 L188,24 L176,68 L162,72 Z" fill="#f97316" stroke="#111" strokeWidth="1.5" />
          </g>

          {/* Drum Support Frame */}
          <path d="M90,72 L106,56 M205,72 L192,56" stroke="#111" strokeWidth="4" strokeLinecap="round" />

          {/* Wheels */}
          {[46, 130, 195].map((cx) => (
            <g key={cx} style={{ transformOrigin: `${cx}px 90px`, animation: 'grout-drum-spin 0.45s linear infinite' }}>
              <circle cx={cx} cy="90" r="15" fill="#111" stroke="#000" strokeWidth="2" />
              <circle cx={cx} cy="90" r="7" fill="#94a3b8" />
              <line x1={cx - 6} y1="90" x2={cx + 6} y2="90" stroke="#111" strokeWidth="2" />
              <line x1={cx} y1="84" x2={cx} y2="96" stroke="#111" strokeWidth="2" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
