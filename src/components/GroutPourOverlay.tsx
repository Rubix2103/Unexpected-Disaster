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
    </div>
  );
};
