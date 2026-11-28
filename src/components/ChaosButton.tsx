import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useChaos } from '../hooks/useChaos';
import { FALSE_FEEDBACK_MESSAGES, pickRandom } from '../utils/chaosEngine';

export type ChaosButtonMode =
  | 'moving'
  | 'mutating'
  | 'false-feedback'
  | 'confirm'
  | 'decoy'
  | 'normal';

interface ChaosButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  mode?: ChaosButtonMode;
  onAction?: () => void;
  decoyMessage?: string;
  children: React.ReactNode;
}

const MUTATING_LABELS = [
  'Submit',
  'Continue',
  'Proceed',
  "Don't proceed",
  'Are you sure?',
  'Absolutely not',
  'Maybe',
  "Submitn't",
  'Click here',
  "Don't click here",
  'Final submission',
  'Final final submission',
];

const CONFIRM_STAGES = [
  'Are you really sure?',
  'Are you REALLY really sure?',
  'Last confirmation. Probably.',
];

export const ChaosButton: React.FC<ChaosButtonProps> = ({
  mode = 'normal',
  onAction,
  decoyMessage,
  children,
  className = '',
  style,
  onClick,
  ...rest
}) => {
  const { state, registerClick, addFrustration, showToast } = useChaos();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dodgeCount, setDodgeCount] = useState(0);
  const [mutatedLabel, setMutatedLabel] = useState<string | null>(null);
  const [confirmStep, setConfirmStep] = useState(0);

  const chaosDisabled =
    state.escapeChaos ||
    state.settings.accessibilityMode ||
    state.settings.reducedMotion ||
    !state.settings.aggressiveButtons ||
    state.demoMode;

  const handleDodge = () => {
    if (chaosDisabled || mode !== 'moving') return;
    // After 3 dodges, let the user actually click it so they're never trapped
    if (dodgeCount >= 3) {
      setOffset({ x: 0, y: 0 });
      return;
    }
    const maxOffset = window.innerWidth < 640 ? 45 : 95;
    const dx = Math.round((Math.random() - 0.5) * 2 * maxOffset);
    const dy = Math.round((Math.random() - 0.5) * 2 * 48);
    setOffset({ x: dx, y: dy });
    setDodgeCount((c) => c + 1);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    registerClick(mode === 'decoy');

    if (mode === 'decoy') {
      addFrustration(5, 'Clicked a suspiciously tempting decoy');
      showToast({
        title: 'Decoy Activated',
        message:
          decoyMessage ||
          'That button looked very important and accomplished absolutely nothing.',
        type: 'warning',
      });
      onClick?.(e);
      return;
    }

    if (mode === 'moving' && !chaosDisabled && dodgeCount < 2 && window.innerWidth < 768) {
      // Mobile tap-based dodge once before allowing click
      handleDodge();
      addFrustration(2);
      return;
    }

    if (mode === 'confirm' && !chaosDisabled && confirmStep < CONFIRM_STAGES.length) {
      setConfirmStep((s) => s + 1);
      addFrustration(2);
      showToast({
        message: CONFIRM_STAGES[confirmStep],
        type: 'info',
      });
      return;
    }

    if (mode === 'false-feedback' && !chaosDisabled) {
      showToast({
        title: 'System Feedback',
        message: pickRandom(FALSE_FEEDBACK_MESSAGES),
        type: Math.random() > 0.5 ? 'error' : 'success',
      });
    }

    if (mode === 'mutating' && !chaosDisabled) {
      setMutatedLabel(pickRandom(MUTATING_LABELS));
    }

    setConfirmStep(0);
    setOffset({ x: 0, y: 0 });
    setDodgeCount(0);
    onClick?.(e);
    onAction?.();
  };

  const displayContent =
    confirmStep > 0 && !chaosDisabled
      ? CONFIRM_STAGES[confirmStep - 1]
      : mutatedLabel && !chaosDisabled
      ? mutatedLabel
      : children;

  return (
    <motion.button
      type={rest.type || 'button'}
      animate={chaosDisabled ? { x: 0, y: 0 } : { x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      onMouseEnter={() => {
        if (mode === 'moving') handleDodge();
        if (mode === 'mutating' && !chaosDisabled && Math.random() < 0.6) {
          setMutatedLabel(pickRandom(MUTATING_LABELS));
        }
      }}
      onClick={handleClick}
      className={className}
      style={{
        position: 'relative',
        ...style,
      }}
      {...(rest as Record<string, unknown>)}
    >
      {displayContent}
    </motion.button>
  );
};
