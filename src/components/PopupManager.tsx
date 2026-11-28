import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';

export const PopupManager: React.FC = () => {
  const { popups, dismissPopup, state } = useChaos();

  // Allow Escape key to always dismiss top popup
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && popups.length > 0) {
        dismissPopup(popups[popups.length - 1].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [popups, dismissPopup]);

  if (popups.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 900,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      role="dialog"
      aria-modal="true"
    >
      <AnimatePresence>
        {popups.map((popup, index) => {
          const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
          const offsetX =
            state.escapeChaos || state.settings.accessibilityMode
              ? 0
              : index * 14 + (isMobile ? 6 : 0);
          const offsetY =
            state.escapeChaos || state.settings.accessibilityMode
              ? 0
              : index * 14;

          const styleClass =
            popup.style === 'win98'
              ? 'win98-box'
              : popup.style === 'neon'
              ? 'neon-card'
              : 'brutal-card';

          return (
            <motion.div
              key={popup.id}
              initial={{ scale: 0.85, opacity: 0, rotate: state.escapeChaos ? 0 : -2 }}
              animate={{ scale: 1, opacity: 1, rotate: 0, x: offsetX, y: offsetY }}
              exit={{ scale: 0.85, opacity: 0 }}
              className={styleClass}
              style={{
                maxWidth: '460px',
                width: '100%',
                overflow: 'hidden',
                position: index === popups.length - 1 ? 'relative' : 'absolute',
              }}
            >
              {popup.style === 'win98' ? (
                <div className="win98-titlebar">
                  <span>{popup.title}</span>
                  <button
                    type="button"
                    aria-label="Close popup"
                    onClick={() => dismissPopup(popup.id, true)}
                    className="win98-btn"
                    style={{ padding: '1px 6px', fontSize: '0.75rem' }}
                  >
                    X
                  </button>
                </div>
              ) : (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    backgroundColor: popup.style === 'neon' ? '#8A2BE2' : '#FFFF00',
                    color: popup.style === 'neon' ? '#FFFFFF' : '#111111',
                    borderBottom: '3px solid #111111',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.95rem',
                  }}
                >
                  <span>{popup.title}</span>
                  <button
                    type="button"
                    aria-label="Close popup"
                    onClick={() => dismissPopup(popup.id, true)}
                    style={{
                      background: '#FF0000',
                      color: '#FFFFFF',
                      border: '2px solid #111111',
                      padding: '2px 6px',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <X size={16} />
                  </button>
                </div>
              )}

              <div style={{ padding: '20px 18px' }}>
                <p
                  style={{
                    margin: '0 0 18px 0',
                    fontSize: '1rem',
                    lineHeight: 1.5,
                    fontFamily:
                      popup.style === 'neon' ? 'var(--font-mono)' : 'var(--font-sans)',
                  }}
                >
                  {popup.message}
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                    justifyContent: 'flex-end',
                  }}
                >
                  {popup.buttons.map((btn, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={popup.style === 'win98' ? 'win98-btn' : ''}
                      onClick={() => {
                        btn.action();
                        dismissPopup(popup.id);
                      }}
                      style={
                        popup.style === 'win98'
                          ? undefined
                          : {
                              padding: '8px 14px',
                              fontWeight: 700,
                              border: '3px solid #111111',
                              backgroundColor:
                                btn.variant === 'danger'
                                  ? '#FF0000'
                                  : btn.variant === 'primary'
                                  ? '#39FF14'
                                  : '#FFFFFF',
                              color: btn.variant === 'danger' ? '#FFFFFF' : '#111111',
                            }
                      }
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
