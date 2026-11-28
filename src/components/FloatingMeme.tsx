import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { FloatingMemeItem } from '../types/chaos';

interface FloatingMemeProps {
  meme: FloatingMemeItem;
}

const StickerSvg: React.FC<{ type?: FloatingMemeItem['stickerType']; emoji?: string }> = ({
  type,
  emoji,
}) => {
  if (!type || type === 'text') return null;

  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '34px',
        height: '34px',
        borderRadius: '50%',
        background: '#111111',
        border: '2px solid #FFFFFF',
        fontSize: '1.25rem',
        flexShrink: 0,
      }}
    >
      {emoji || '💥'}
    </span>
  );
};

export const FloatingMeme: React.FC<FloatingMemeProps> = ({ meme }) => {
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (meme.animation !== 'mouse-follow') return;
    const onMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX + 16, y: e.clientY + 16 });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [meme.animation]);

  const getMotionProps = () => {
    switch (meme.animation) {
      case 'fly-across':
        return {
          initial: { x: '-30vw', y: 0, opacity: 0, rotate: meme.rotation },
          animate: { x: '110vw', y: -20, opacity: [0, 1, 1, 0], rotate: meme.rotation + 12 },
          transition: { duration: meme.durationMs / 1000, ease: 'easeInOut' as const },
        };
      case 'falling':
        return {
          initial: { y: '-20vh', opacity: 0, rotate: -20 },
          animate: { y: '85vh', opacity: [0, 1, 1, 0], rotate: 24 },
          transition: { duration: meme.durationMs / 1000, ease: 'easeIn' as const },
        };
      case 'spin':
        return {
          initial: { scale: 0.4, opacity: 0, rotate: 0 },
          animate: { scale: [0.4, 1.15, 0.9], opacity: [0, 1, 1, 0], rotate: 360 },
          transition: { duration: meme.durationMs / 1000 },
        };
      case 'bounce':
        return {
          initial: { y: 40, scale: 0.7, opacity: 0 },
          animate: { y: [40, -24, 8, -12, 0], scale: 1, opacity: [0, 1, 1, 0] },
          transition: { duration: meme.durationMs / 1000 },
        };
      case 'shrink':
        return {
          initial: { scale: 1.8, opacity: 0.95 },
          animate: { scale: 0.2, opacity: 0 },
          transition: { duration: meme.durationMs / 1000, ease: 'easeIn' as const },
        };
      case 'random-direction':
        return {
          initial: { x: 0, y: 0, scale: 0.6, opacity: 0 },
          animate: {
            x: (meme.startX > 50 ? -1 : 1) * 160,
            y: (meme.startY > 50 ? -1 : 1) * 120,
            scale: 1.05,
            opacity: [0, 1, 1, 0],
          },
          transition: { duration: meme.durationMs / 1000 },
        };
      case 'floating':
        return {
          initial: { y: 12, opacity: 0 },
          animate: { y: [12, -18, 6, -12], opacity: [0, 1, 1, 0] },
          transition: { duration: meme.durationMs / 1000 },
        };
      case 'mouse-follow':
      case 'pop':
      default:
        return {
          initial: { scale: 0.3, opacity: 0, rotate: meme.rotation },
          animate: { scale: [0.3, 1.12, 1], opacity: [0, 1, 1, 0] },
          transition: { duration: meme.durationMs / 1000 },
        };
    }
  };

  const motionProps = getMotionProps();

  const positionStyle: React.CSSProperties =
    meme.animation === 'mouse-follow' && cursorPos
      ? { left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }
      : meme.animation === 'fly-across'
      ? { left: 0, top: `${meme.startY}%` }
      : meme.animation === 'falling'
      ? { left: `${meme.startX}%`, top: 0 }
      : { left: `${meme.startX}%`, top: `${meme.startY}%` };

  return (
    <motion.div
      {...motionProps}
      style={{
        position: 'fixed',
        ...positionStyle,
        zIndex: 880,
        pointerEvents: 'none',
        backgroundColor: meme.bgColor,
        color: meme.color,
        border: '4px solid #111111',
        boxShadow: '6px 6px 0px #111111',
        padding: '10px 14px',
        fontFamily: 'var(--font-display)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        maxWidth: '280px',
      }}
    >
      <StickerSvg type={meme.stickerType} emoji={meme.emoji} />
      <div>
        <div style={{ fontSize: meme.rarity === 'legendary' ? '1.05rem' : '0.9rem', lineHeight: 1.15 }}>
          {meme.label}
        </div>
        {meme.subtext && (
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              marginTop: '3px',
              opacity: 0.9,
            }}
          >
            {meme.subtext}
          </div>
        )}
      </div>
    </motion.div>
  );
};
