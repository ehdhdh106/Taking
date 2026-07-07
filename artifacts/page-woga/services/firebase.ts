/**
 * Firebase initialization for Page Woga.
 *
 * Uses the Firebase JS SDK (works across iOS, Android, and web in the
 * Expo managed workflow without native config files). Values below are
 * sourced directly from the project's google-services.json
 * (Firebase project: page-woga).
 */
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDjQLfqXHeXSJI0EqzM6VHvaLUd9NyuNlI",
  authDomain: "page-woga.firebaseapp.com",
  projectId: "page-woga",
  storageBucket: "page-woga.firebasestorage.app",
  messagingSenderId: "193277107112",
  appId: "1:193277107112:android:4ee175f6b4f34d35505b9d",
};

export const firebaseApp: FirebaseApp = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

export const firestore: Firestore = getFirestore(firebaseApp);

export const storage: FirebaseStorage = getStorage(firebaseApp);

export const auth: Auth = getAuth(firebaseApp);
