"use client";

import { useState } from "react";

/** Optional: leave an email to hear when a resting piece returns. */
export function NotifyForm({ slugs }: { slugs: string[] }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, slugs }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="notify">
      <label htmlFor="notify-email" style={{ display: "block", fontWeight: 600, fontSize: 17 }}>
        Want to know when it&apos;s back? <span className="muted" style={{ fontWeight: 400 }}>(Optional)</span>
      </label>
      <p className="muted" style={{ margin: "6px 0 14px", fontSize: 16 }}>Enter your email to receive a one-time notification when this project is available again.</p>
      {state === "done" ? (
        <p className="form-msg" style={{ color: "var(--live)", fontWeight: 500 }}>Noted. You&apos;ll hear from me when it&apos;s back.</p>
      ) : (
        <form onSubmit={submit}>
          <input id="notify-email" className="field" type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button type="submit" className="btn btn-outline" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Notify Me"}</button>
        </form>
      )}
      {state === "error" && <p role="alert" className="form-msg" style={{ color: "var(--rest)" }}>That didn&apos;t go through. Check the address and try again.</p>}
      <p className="form-msg muted">Your email will only be used to notify you when this project returns.</p>
    </div>
  );
}
