/**
 * Backend data foundation for the "Typing Battle" game (Lili Games).
 *
 * This module only defines the Firestore collections and data models that
 * future Typing Battle features (matchmaking, timers, scoring, gameplay,
 * real-time sync, etc.) will build on top of. No gameplay logic lives here.
 *
 * The `TypingBattleRepository` in `@/services/typingBattleRepository` is the
 * intended entry point for app code — it wraps the helpers below with
 * consistent error handling. These module-level functions remain exported
 * for direct/low-level use and to keep the repository's implementation thin.
 */
import {
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
  type DocumentData,
  type QueryDocumentSnapshot,
  type Timestamp,
} from "firebase/firestore";

import { firestore } from "@/services/firebase";

/** Centralized Firestore collection paths for the Typing Battle feature. */
export const TYPING_PARAGRAPHS_COLLECTION = "typing_paragraphs";
export const TYPING_BATTLES_COLLECTION = "typing_battles";

export type TypingBattleStatus =
  | "waiting"
  | "in_progress"
  | "completed"
  | "cancelled";

/**
 * Shape of a document as it is stored in `typing_paragraphs/{paragraphId}`.
 * `paragraphId` is intentionally NOT duplicated inside the document body —
 * it is the Firestore document ID. The `TypingParagraph` model below
 * combines the two for convenient use in the app.
 */
export interface TypingParagraphDocument {
  text: string;
  totalWords: number;
}

/** App-facing model for a typing paragraph, used throughout the app. */
export interface TypingParagraph {
  paragraphId: string;
  text: string;
  totalWords: number;
}

/**
 * Shape of a document as it is stored in `typing_battles/{battleId}`.
 * `battleId` is the Firestore document ID and is not duplicated in the body.
 */
export interface TypingBattleDocument {
  player1Uid: string;
  player2Uid: string | null;
  paragraphId: string;
  status: TypingBattleStatus;
  createdAt: Timestamp | ReturnType<typeof serverTimestamp>;
}

/** App-facing model for a typing battle, used throughout the app. */
export interface TypingBattle {
  battleId: string;
  player1Uid: string;
  player2Uid: string | null;
  paragraphId: string;
  status: TypingBattleStatus;
  createdAt: Timestamp | null;
}

function toTypingParagraph(
  snapshot: QueryDocumentSnapshot<DocumentData>,
): TypingParagraph {
  const data = snapshot.data() as TypingParagraphDocument;
  return {
    paragraphId: snapshot.id,
    text: data.text,
    totalWords: data.totalWords,
  };
}

function toTypingBattle(
  snapshot: QueryDocumentSnapshot<DocumentData>,
): TypingBattle {
  const data = snapshot.data() as TypingBattleDocument;
  return {
    battleId: snapshot.id,
    player1Uid: data.player1Uid,
    player2Uid: data.player2Uid ?? null,
    paragraphId: data.paragraphId,
    status: data.status,
    createdAt: (data.createdAt as Timestamp) ?? null,
  };
}

/**
 * Fetches a single typing paragraph by ID. Returns `null` if it doesn't
 * exist.
 */
export async function getTypingParagraph(
  paragraphId: string,
): Promise<TypingParagraph | null> {
  const snapshot = await getDoc(
    doc(firestore, TYPING_PARAGRAPHS_COLLECTION, paragraphId),
  );
  if (!snapshot.exists()) return null;
  return toTypingParagraph(snapshot as QueryDocumentSnapshot<DocumentData>);
}

/** Lists all typing paragraphs. */
export async function listActiveTypingParagraphs(): Promise<
  TypingParagraph[]
> {
  const snapshot = await getDocs(
    collection(firestore, TYPING_PARAGRAPHS_COLLECTION),
  );
  return snapshot.docs.map(toTypingParagraph);
}

/** Fetches a single typing battle by ID. Returns `null` if it doesn't exist. */
export async function getTypingBattle(
  battleId: string,
): Promise<TypingBattle | null> {
  const snapshot = await getDoc(
    doc(firestore, TYPING_BATTLES_COLLECTION, battleId),
  );
  if (!snapshot.exists()) return null;
  return toTypingBattle(snapshot as QueryDocumentSnapshot<DocumentData>);
}

/**
 * Creates a new typing battle document with status `"waiting"`.
 * This only persists the record — it does not implement matchmaking,
 * timers, scoring, or any gameplay logic.
 */
export async function createTypingBattle(input: {
  battleId: string;
  player1Uid: string;
  paragraphId: string;
}): Promise<TypingBattle> {
  const battleDoc: TypingBattleDocument = {
    player1Uid: input.player1Uid,
    player2Uid: null,
    paragraphId: input.paragraphId,
    status: "waiting",
    createdAt: serverTimestamp(),
  };

  await setDoc(
    doc(firestore, TYPING_BATTLES_COLLECTION, input.battleId),
    battleDoc,
  );

  return {
    battleId: input.battleId,
    player1Uid: battleDoc.player1Uid,
    player2Uid: battleDoc.player2Uid,
    paragraphId: battleDoc.paragraphId,
    status: battleDoc.status,
    createdAt: null,
  };
}

/**
 * Updates only the `status` field of an existing typing battle document.
 * Does not implement any state-machine/transition logic — callers decide
 * which transitions are valid.
 */
export async function updateTypingBattleStatus(
  battleId: string,
  status: TypingBattleStatus,
): Promise<void> {
  await updateDoc(doc(firestore, TYPING_BATTLES_COLLECTION, battleId), {
    status,
  });
}
