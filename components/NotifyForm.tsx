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
      <label htmlFor="notify-email" className="caps" style={{ display: "block", fontSize: 10, color: "var(--taupe)", marginBottom: 14, letterSpacing: "0.26em" }}>
        Optional · email me when it returns
      </label>
      {state === "done" ? (
        <p className="form-msg" style={{ color: "var(--vert)" }}>Noted. You'll hear from me when it's back.</p>
      ) : (
        <form onSubmit={submit}>
          <input id="notify-email" className="field" type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button type="submit" className="btn btn-ligne" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Notify me"}</button>
        </form>
      )}
      {state === "error" && <p role="alert" className="form-msg" style={{ color: "#8a2b22" }}>That didn't go through. Check the address and try again.</p>}
      <p className="form-msg muted" style={{ fontSize: 13 }}>Used only to tell you this piece is back. Nothing else.</p>
    </div>
  );
}
