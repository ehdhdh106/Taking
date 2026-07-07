/**
 * One-off seed script for the `typing_paragraphs` Firestore collection.
 *
 * Uses the Firebase Admin SDK (via FIREBASE_SERVICE_ACCOUNT_KEY) so it can
 * write directly, bypassing the client-facing Firestore security rules
 * that intentionally deny client writes to this collection.
 *
 * Usage:
 *   pnpm exec tsx scripts/seedTypingParagraphs.ts
 */
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

import { typingParagraphSeeds } from "./typingParagraphsData";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

async function main() {
  const rawKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!rawKey) {
    throw new Error(
      "FIREBASE_SERVICE_ACCOUNT_KEY is not set. Add it as a secret before running this script.",
    );
  }

  const serviceAccount = JSON.parse(rawKey);

  if (!getApps().length) {
    initializeApp({ credential: cert(serviceAccount) });
  }

  const firestore = getFirestore();
  const collectionRef = firestore.collection("typing_paragraphs");

  let written = 0;
  for (const seed of typingParagraphSeeds) {
    const totalWords = countWords(seed.text);
    await collectionRef.doc(seed.paragraphId).set({
      text: seed.text,
      totalWords,
    });
    written += 1;
    console.log(`Seeded ${seed.paragraphId} (${totalWords} words)`);
  }

  console.log(`\nDone. Seeded ${written} typing paragraphs.`);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Failed to seed typing paragraphs:", err);
    process.exit(1);
  });
