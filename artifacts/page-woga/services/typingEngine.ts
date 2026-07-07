/**
 * Typing Engine — pure state machine, no React, no Firebase, no UI.
 *
 * Responsibilities:
 *   - Own the canonical `typed` string.
 *   - Expose a minimal action surface that the custom keyboard will call.
 *   - Notify subscribers on every state change so any layer (hook, anti-cheat,
 *     timer, scoring) can react without coupling to React internals.
 *
 * What is deliberately NOT here:
 *   - Paragraph matching / word checking  (scoring layer)
 *   - Timer / WPM calculation             (timer layer)
 *   - Character limits / submit logic     (game-rules layer)
 *   - Any network call                    (repository layer)
 */

// ─── State ────────────────────────────────────────────────────────────────────

export interface TypingEngineState {
  /** The full string the player has typed so far. */
  typed: string;
}

// ─── Action surface ───────────────────────────────────────────────────────────

/**
 * The contract every custom keyboard button must satisfy.
 * Nothing else should mutate the engine state directly.
 */
export interface TypingEngineActions {
  /** Insert a single printable character (e.g. "a", "B", "3", "!"). */
  insertChar(char: string): void;
  /** Insert a space character. */
  insertSpace(): void;
  /** Delete the last character (no-op if the string is already empty). */
  backspace(): void;
  /** Reset the typed string back to empty (used on game restart). */
  clear(): void;
  /** Return an immutable snapshot of current state (useful for anti-cheat). */
  getSnapshot(): Readonly<TypingEngineState>;
}

// ─── Factory ──────────────────────────────────────────────────────────────────

/**
 * Create a new typing engine instance.
 *
 * @param onStateChange  Called synchronously after every mutation with the new
 *                       state. Wire this to React state (or any observer) to
 *                       drive re-renders.
 */
export function createTypingEngine(
  onStateChange: (state: Readonly<TypingEngineState>) => void,
): TypingEngineActions {
  let state: TypingEngineState = { typed: "" };

  function commit(next: TypingEngineState): void {
    state = next;
    onStateChange(Object.freeze({ ...state }));
  }

  return {
    insertChar(char) {
      if (typeof char !== "string" || char.length !== 1) return;
      commit({ typed: state.typed + char });
    },

    insertSpace() {
      commit({ typed: state.typed + " " });
    },

    backspace() {
      if (state.typed.length === 0) return;
      commit({ typed: state.typed.slice(0, -1) });
    },

    clear() {
      commit({ typed: "" });
    },

    getSnapshot() {
      return Object.freeze({ ...state });
    },
  };
}
