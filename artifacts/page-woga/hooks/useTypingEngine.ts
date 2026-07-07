/**
 * useTypingEngine — React bridge for the pure TypingEngine.
 *
 * Owns the engine instance for the lifetime of the component that calls it.
 * Exposes:
 *   - `typed`    — reactive string; updates on every keystroke → drives re-renders.
 *   - `keyboard` — stable action object; custom keyboard buttons call these methods.
 *
 * Anti-cheat, timer, and scoring layers can be added here later by subscribing
 * to the same `onStateChange` callback inside `createTypingEngine`.
 */
import { useRef, useState } from "react";

import {
  createTypingEngine,
  type TypingEngineActions,
  type TypingEngineState,
} from "@/services/typingEngine";

export interface UseTypingEngineResult {
  /** The current typed string — always up-to-date, drives TypingDisplay. */
  typed: string;
  /**
   * Stable reference to the keyboard action surface.
   * Pass this down to the custom keyboard component.
   * Future layers (anti-cheat, scoring) will extend this interface.
   */
  keyboard: TypingEngineActions;
}

export function useTypingEngine(): UseTypingEngineResult {
  const [typed, setTyped] = useState<string>("");

  const engineRef = useRef<TypingEngineActions | null>(null);
  if (engineRef.current === null) {
    engineRef.current = createTypingEngine((state: Readonly<TypingEngineState>) => {
      setTyped(state.typed);
    });
  }

  return {
    typed,
    keyboard: engineRef.current,
  };
}
