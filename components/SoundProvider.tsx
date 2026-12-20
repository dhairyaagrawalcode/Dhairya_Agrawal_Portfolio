"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { soundEngine } from "@/lib/sound";

interface SoundContextValue {
  enabled: boolean;
  toggle: () => void;
  playHover: (pitch?: number) => void;
  playClick: (pitch?: number) => void;
  playModalOpen: () => void;
  playModalClose: () => void;
  playSuccess: () => void;
  startBreathe: () => void;
  stopBreathe: () => void;
}

const SoundContext = createContext<SoundContextValue>({
  enabled: true,
  toggle: () => {},
  playHover: () => {},
  playClick: () => {},
  playModalOpen: () => {},
  playModalClose: () => {},
  playSuccess: () => {},
  startBreathe: () => {},
  stopBreathe: () => {},
});

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const unlock = () => {
      soundEngine.unlock();
    };
    window.addEventListener("pointerdown", unlock, { passive: true, once: true });
    window.addEventListener("keydown", unlock, { passive: true, once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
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
        toggle,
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
