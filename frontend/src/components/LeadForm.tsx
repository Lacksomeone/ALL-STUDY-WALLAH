"use client";

import { useMemo, useState } from "react";
import { getFirebaseAuth, getFirebaseStatus } from "@/lib/firebase";

export function LeadForm() {
  const backendBase = useMemo(
    () => process.env.NEXT_PUBLIC_BACKEND_BASE_URL || "http://localhost:5001",
    []
  );

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const auth = getFirebaseAuth();
      const token = await auth?.currentUser?.getIdToken().catch(() => undefined);
      const res = await fetch(`${backendBase}/api/leads`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ name, phone, message, source: "landing" }),
      });

      if (!res.ok) throw new Error("Bad response");
      setStatus("sent");
      setName("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  const fb = getFirebaseStatus();

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      {!fb.enabled ? (
        <div className="rounded-2xl border border-amber-200/30 bg-amber-200/10 p-4 text-sm text-amber-100">
          Firebase env missing/invalid. Website will still run, but Google login won’t work until you fill{" "}
          <code className="font-semibold">frontend/.env.local</code>.
        </div>
      ) : null}
      <div className="grid gap-3 md:grid-cols-2">
        <label className="grid gap-1 text-sm text-white/80">
          Name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            minLength={2}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none backdrop-blur focus:border-white/30"
            placeholder="Your name"
          />
        </label>
        <label className="grid gap-1 text-sm text-white/80">
          Phone
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none backdrop-blur focus:border-white/30"
            placeholder="Mobile number"
          />
        </label>
      </div>

      <label className="grid gap-1 text-sm text-white/80">
        Message (optional)
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none backdrop-blur focus:border-white/30"
          placeholder="What do you need help with?"
        />
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Request a callback"}
        </button>
        {status === "sent" ? (
          <span className="text-sm font-semibold text-lime-300">
            Sent. We’ll contact you soon.
          </span>
        ) : null}
        {status === "error" ? (
          <span className="text-sm font-semibold text-red-300">
            Could not send. Is the backend running?
          </span>
        ) : null}
      </div>
    </form>
  );
}

