import { getFrustrationLevel } from '../utils/chaosEngine';
import { useChaos } from './useChaos';

export function useFrustration() {
  const { state, addFrustration, setFrustration } = useChaos();
  const level = getFrustrationLevel(state.frustration);

  return {
    score: state.frustration,
    level,
    addFrustration,
    setFrustration,
  };
}
