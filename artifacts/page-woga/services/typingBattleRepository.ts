/**
 * Data access layer for the "Typing Battle" game (Lili Games).
 *
 * `TypingBattleRepository` is the single entry point app code should use to
 * talk to Firestore for Typing Battle data. It wraps the low-level
 * collection helpers in `@/services/typingBattle` with consistent error
 * handling and null-safety, and centralizes all Firestore paths as
 * constants (re-exported from `@/services/typingBattle`).
 *
 * No matchmaking, gameplay, timer, scoring, UI, Cloud Functions, wallet,
 * entry-fee, or real-time listener logic lives here — this is intentionally
 * a thin, reusable backend service for future Typing Battle features.
 */
import {
  getTypingBattle,
  createTypingBattle,
  listActiveTypingParagraphs,
  updateTypingBattleStatus,
  TYPING_BATTLES_COLLECTION,
  TYPING_PARAGRAPHS_COLLECTION,
  type TypingBattle,
  type TypingBattleStatus,
  type TypingParagraph,
} from "@/services/typingBattle";

export { TYPING_BATTLES_COLLECTION, TYPING_PARAGRAPHS_COLLECTION };

/** Thrown when an operation targets a typing battle that doesn't exist. */
export class TypingBattleNotFoundError extends Error {
  constructor(battleId: string) {
    super(`Typing battle "${battleId}" was not found.`);
    this.name = "TypingBattleNotFoundError";
  }
}

/**
 * Thrown when a Firestore operation fails for a reason other than
 * "not found" (network error, permission error, etc). Wraps the original
 * error as `cause` so callers/logs retain the underlying detail.
 */
export class TypingBattleRepositoryError extends Error {
  constructor(message: string, cause?: unknown) {
    super(message);
    this.name = "TypingBattleRepositoryError";
    if (cause !== undefined) {
      (this as { cause?: unknown }).cause = cause;
    }
  }
}

class TypingBattleRepository {
  /**
   * Fetches all typing paragraphs.
   * Returns an empty array if none exist — never throws for "no results".
   */
  async getActiveParagraphs(): Promise<TypingParagraph[]> {
    try {
      return await listActiveTypingParagraphs();
    } catch (err) {
      throw new TypingBattleRepositoryError(
        "Failed to fetch active typing paragraphs.",
        err,
      );
    }
  }

  /**
   * Creates a new typing battle document with status `"waiting"` and a
   * single player assigned. Does not perform matchmaking.
   */
  async createBattle(input: {
    battleId: string;
    player1Uid: string;
    paragraphId: string;
  }): Promise<TypingBattle> {
    if (!input.battleId || !input.player1Uid || !input.paragraphId) {
      throw new TypingBattleRepositoryError(
        "battleId, player1Uid, and paragraphId are all required to create a typing battle.",
      );
    }

    try {
      return await createTypingBattle(input);
    } catch (err) {
      throw new TypingBattleRepositoryError(
        `Failed to create typing battle "${input.battleId}".`,
        err,
      );
    }
  }

  /**
   * Reads a typing battle by ID. Returns `null` when the battle does not
   * exist rather than throwing, so callers can handle "not found" as data.
   */
  async getBattleById(battleId: string): Promise<TypingBattle | null> {
    try {
      return await getTypingBattle(battleId);
    } catch (err) {
      throw new TypingBattleRepositoryError(
        `Failed to read typing battle "${battleId}".`,
        err,
      );
    }
  }

  /**
   * Updates a battle's `status` field. Throws `TypingBattleNotFoundError`
   * if the battle doesn't exist, so callers can distinguish "not found"
   * from other failures.
   */
  async updateBattleStatus(
    battleId: string,
    status: TypingBattleStatus,
  ): Promise<void> {
    const existing = await this.getBattleById(battleId);
    if (!existing) {
      throw new TypingBattleNotFoundError(battleId);
    }

    try {
      await updateTypingBattleStatus(battleId, status);
    } catch (err) {
      throw new TypingBattleRepositoryError(
        `Failed to update status for typing battle "${battleId}".`,
        err,
      );
    }
  }
}

/** Singleton instance — import and use this rather than the class directly. */
export const typingBattleRepository = new TypingBattleRepository();

export type { TypingBattle, TypingBattleStatus, TypingParagraph };
