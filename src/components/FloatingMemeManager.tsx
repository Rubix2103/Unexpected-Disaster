import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useChaos } from '../hooks/useChaos';
import { FloatingMeme } from './FloatingMeme';

export const FloatingMemeManager: React.FC = () => {
  const { floatingMemes, state } = useChaos();

  if (
    state.escapeChaos ||
    !state.settings.floatingMemesEnabled ||
    state.settings.reducedMotion ||
    state.settings.accessibilityMode
  ) {
    return null;
  }

  return (
    <div
      className="no-print"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 880,
      }}
    >
      <AnimatePresence>
        {floatingMemes.map((meme) => (
          <FloatingMeme key={meme.id} meme={meme} />
        ))}
      </AnimatePresence>
    </div>
  );
};
