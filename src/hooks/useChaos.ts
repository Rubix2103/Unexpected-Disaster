import { useContext } from 'react';
import { ChaosContext } from '../context/ChaosContext';

export function useChaos() {
  const ctx = useContext(ChaosContext);
  if (!ctx) {
    throw new Error('useChaos must be used inside a ChaosProvider');
  }
  return ctx;
}
