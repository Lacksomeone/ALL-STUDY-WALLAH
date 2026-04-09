"use client";

import { useEffect, useState } from "react";
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import { getFirebaseAuth, getFirebaseStatus } from "@/lib/firebase";

export function AuthControls() {
  const [user, setUser] = useState<User | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    return onAuthStateChanged(auth, setUser);
  }, []);

  const onLogin = async () => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    setBusy(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } finally {
      setBusy(false);
    }
  };

  const onLogout = async () => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    setBusy(true);
    try {
      await signOut(auth);
    } finally {
      setBusy(false);
    }
  };

  const status = getFirebaseStatus();
  if (!status.enabled) {
    return (
      <span className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white/70">
        Firebase not configured
      </span>
    );
  }

  if (user) {
    return (
      <div className="flex flex-wrap items-center gap-3 text-sm text-white/80">
        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">
          {user.displayName || user.email || user.uid}
        </span>
        <button
          onClick={onLogout}
          disabled={busy}
          className="rounded-full border border-white/15 bg-white/10 px-4 py-2 font-semibold text-white hover:bg-white/15 disabled:opacity-60"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={onLogin}
      disabled={busy}
      className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90 disabled:opacity-60"
    >
      Sign in with Google
    </button>
  );
}

