import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useChaos } from '../hooks/useChaos';

export const ToastManager: React.FC = () => {
  const { toasts, dismissToast } = useChaos();

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 950,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '340px',
        width: 'calc(100vw - 40px)',
        pointerEvents: 'none',
      }}
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const colors =
            toast.type === 'achievement'
              ? { bg: '#FFFF00', fg: '#111111', border: '#FF00A8' }
              : toast.type === 'error'
              ? { bg: '#FF0000', fg: '#FFFFFF', border: '#FFFF00' }
              : toast.type === 'success'
              ? { bg: '#39FF14', fg: '#111111', border: '#111111' }
              : toast.type === 'warning'
              ? { bg: '#FF6A00', fg: '#111111', border: '#111111' }
              : { bg: '#00FFFF', fg: '#111111', border: '#8A2BE2' };

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.9 }}
              style={{
                pointerEvents: 'auto',
                backgroundColor: colors.bg,
                color: colors.fg,
                border: `4px solid ${colors.border}`,
                boxShadow: '5px 5px 0px #111111',
                padding: '12px 14px',
                fontFamily:
                  toast.type === 'achievement' ? 'var(--font-sans)' : 'var(--font-mono)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
              }}
            >
              <div style={{ marginTop: '2px', flexShrink: 0 }}>
                {toast.type === 'achievement' ? (
                  <Award size={20} />
                ) : toast.type === 'error' || toast.type === 'warning' ? (
                  <AlertCircle size={18} />
                ) : toast.type === 'success' ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <Info size={18} />
                )}
              </div>
              <div style={{ flex: 1, fontSize: '0.84rem' }}>
                {toast.title && (
                  <div style={{ fontWeight: 800, marginBottom: '2px' }}>{toast.title}</div>
                )}
                <div>{toast.message}</div>
              </div>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => dismissToast(toast.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: colors.fg,
                  padding: '2px',
                  display: 'flex',
                }}
              >
                <X size={15} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
