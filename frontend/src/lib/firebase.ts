import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

type FirebaseServices = {
  enabled: boolean;
  app: FirebaseApp | null;
  auth: Auth | null;
  db: Firestore | null;
  error: string | null;
};

let cache: FirebaseServices | null = null;

function hasFirebaseConfig() {
  return Boolean(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
      process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET &&
      process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID &&
      process.env.NEXT_PUBLIC_FIREBASE_APP_ID
  );
}

function initFirebase(): FirebaseServices {
  if (cache) return cache;

  if (!hasFirebaseConfig()) {
    cache = { enabled: false, app: null, auth: null, db: null, error: "missing-config" };
    return cache;
  }

  try {
    const firebaseConfig = {
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
    };

    const app = getApps().length ? getApps()[0]! : initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getFirestore(app);

    cache = { enabled: true, app, auth, db, error: null };
    return cache;
  } catch (e) {
    cache = { enabled: false, app: null, auth: null, db: null, error: String(e) };
    return cache;
  }
}

export function getFirebaseAuth() {
  return initFirebase().auth;
}

export function getFirebaseDb() {
  return initFirebase().db;
}

export function getFirebaseStatus() {
  const s = initFirebase();
  return { enabled: s.enabled, error: s.error };
}

