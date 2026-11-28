import { useCallback } from 'react';
import type { SoundEventId } from '../types/chaos';
import { memeAudioManager } from '../utils/memeAudioManager';

export function useAudio() {
  const playSound = useCallback((eventId: SoundEventId, force = false) => {
    memeAudioManager.markInteracted();
    memeAudioManager.playSound(eventId, force);
  }, []);

  const stopAllSounds = useCallback(() => {
    memeAudioManager.stopAll();
  }, []);

  return { playSound, stopAllSounds };
}
