"use client";

/**
 * React Sound Context Provider (`components/SoundProvider.tsx`)
 * Exposes opt-in procedural Web Audio controls (`enabled`, `toggle`, and tactile
 * sound triggers) to all client components via `useSound()`. Defaults to OFF
 * for a quiet first impression and unlocks AudioContext on user gesture.
 */
import React, { createContext, useContext, useEffect, useState } from "react";
import { soundEngine } from "@/lib/sound";

interface SoundContextValue {
  enabled: boolean;
  unlocked: boolean;
  toggle: () => void;
  unlock: () => void;
  playHover: (pitch?: number) => void;
  playClick: (pitch?: number) => void;
  playModalOpen: () => void;
  playModalClose: () => void;
  playSuccess: () => void;
  startBreathe: () => void;
  stopBreathe: () => void;
}

const SoundContext = createContext<SoundContextValue>({
  enabled: false,
  unlocked: false,
  toggle: () => {},
  unlock: () => {},
  playHover: () => {},
  playClick: () => {},
  playModalOpen: () => {},
  playModalClose: () => {},
  playSuccess: () => {},
  startBreathe: () => {},
  stopBreathe: () => {},
});

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    const unsubscribe = soundEngine.subscribeUnlock((isRunning) => {
      setUnlocked(isRunning);
    });

    // Attempt eager unlock (succeeds immediately if browser allows autoplay)
    soundEngine.tryAutoUnlock();

    const handleGesture = () => {
      soundEngine.unlock();
    };

    window.addEventListener("pointerdown", handleGesture, { passive: true });
    window.addEventListener("keydown", handleGesture, { passive: true });
    window.addEventListener("touchstart", handleGesture, { passive: true });

    return () => {
      unsubscribe();
      window.removeEventListener("pointerdown", handleGesture);
      window.removeEventListener("keydown", handleGesture);
      window.removeEventListener("touchstart", handleGesture);
    };
  }, []);

  const toggle = () => {
    setEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  };

  return (
    <SoundContext.Provider
      value={{
        enabled,
        unlocked,
        toggle,
        unlock: () => soundEngine.unlock(),
        playHover: (pitch) => soundEngine.playHover(pitch),
        playClick: (pitch) => soundEngine.playClick(pitch),
        playModalOpen: () => soundEngine.playModalOpen(),
        playModalClose: () => soundEngine.playModalClose(),
        playSuccess: () => soundEngine.playSuccess(),
        startBreathe: () => soundEngine.startBreathe(),
        stopBreathe: () => soundEngine.stopBreathe(),
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  return useContext(SoundContext);
}
