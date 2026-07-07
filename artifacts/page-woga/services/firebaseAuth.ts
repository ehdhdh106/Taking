/**
 * User account creation backed by Firebase Authentication + Cloud Firestore.
 *
 * Firebase Authentication has no native "phone + password" account type
 * without SMS/OTP verification, so each phone number is mapped to a
 * deterministic, private synthetic email used only as the Auth identifier.
 * The phone number itself is what's shown/used everywhere in the app.
 */
import {
  createUserWithEmailAndPassword,
  deleteUser,
  fetchSignInMethodsForEmail,
  signInWithEmailAndPassword,
  signOut,
  type User as FirebaseUser,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";

import { auth, firestore } from "@/services/firebase";

export interface PublicUser {
  id: string;
  phone: string;
  name: string;
  age: number;
  createdAt: number;
}

const USERS_COLLECTION = "users";
const SYNTHETIC_EMAIL_DOMAIN = "phone.pagewoga.app";

function phoneToSyntheticEmail(phone: string): string {
  const sanitized = phone.replace(/[^\d+]/g, "");
  return `${sanitized}@${SYNTHETIC_EMAIL_DOMAIN}`;
}

interface UserDocument {
  uid: string;
  name: string;
  age: number;
  phoneNumber: string;
  createdAt: unknown;
  accountStatus: "active";
}

function toPublicUser(uid: string, data: UserDocument): PublicUser {
  return {
    id: uid,
    phone: data.phoneNumber,
    name: data.name,
    age: data.age,
    createdAt: Date.now(),
  };
}

export async function accountExists(phone: string): Promise<boolean> {
  const syntheticEmail = phoneToSyntheticEmail(phone);
  const methods = await fetchSignInMethodsForEmail(auth, syntheticEmail);
  return methods.length > 0;
}

export async function register(input: {
  phone: string;
  password: string;
  name: string;
  age: number;
}): Promise<
  { success: true; user: PublicUser } | { success: false; error: string }
> {
  const syntheticEmail = phoneToSyntheticEmail(input.phone);

  let firebaseUser: FirebaseUser;
  try {
    const credential = await createUserWithEmailAndPassword(
      auth,
      syntheticEmail,
      input.password,
    );
    firebaseUser = credential.user;
  } catch (err: any) {
    if (err?.code === "auth/email-already-in-use") {
      return { success: false, error: "ALREADY_EXISTS" };
    }
    throw err;
  }

  const userDoc: UserDocument = {
    uid: firebaseUser.uid,
    name: input.name.trim(),
    age: input.age,
    phoneNumber: input.phone,
    createdAt: serverTimestamp(),
    accountStatus: "active",
  };

  try {
    await setDoc(doc(firestore, USERS_COLLECTION, firebaseUser.uid), userDoc);
  } catch (err) {
    // Firestore write failed after the Auth account was created — roll back
    // the Auth account so we never leave an orphaned user with no profile.
    try {
      await deleteUser(firebaseUser);
    } catch {
      // Best-effort rollback; if this also fails there's nothing more we
      // can safely do client-side. The account will simply have no
      // Firestore profile and can be reconciled manually.
    }
    throw err;
  }

  return { success: true, user: toPublicUser(firebaseUser.uid, userDoc) };
}

export async function login(
  phone: string,
  password: string,
): Promise<
  { success: true; user: PublicUser } | { success: false; error: string }
> {
  const syntheticEmail = phoneToSyntheticEmail(phone);
  let firebaseUser: FirebaseUser;
  try {
    const credential = await signInWithEmailAndPassword(
      auth,
      syntheticEmail,
      password,
    );
    firebaseUser = credential.user;
  } catch (err: any) {
    if (
      err?.code === "auth/user-not-found" ||
      err?.code === "auth/invalid-credential"
    ) {
      return { success: false, error: "NOT_FOUND" };
    }
    if (err?.code === "auth/wrong-password") {
      return { success: false, error: "WRONG_PASSWORD" };
    }
    throw err;
  }

  const docSnap = await getDoc(doc(firestore, USERS_COLLECTION, firebaseUser.uid));
  if (!docSnap.exists()) {
    return { success: false, error: "NOT_FOUND" };
  }
  const data = docSnap.data() as UserDocument;
  return { success: true, user: toPublicUser(docSnap.id, data) };
}

export async function getSessionUser(): Promise<PublicUser | null> {
  const currentUser = auth.currentUser;
  if (!currentUser) return null;

  const docSnap = await getDoc(doc(firestore, USERS_COLLECTION, currentUser.uid));
  if (!docSnap.exists()) return null;

  const data = docSnap.data() as UserDocument;
  return toPublicUser(docSnap.id, data);
}

export async function logout(): Promise<void> {
  await signOut(auth);
}
