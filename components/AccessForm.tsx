"use client";

import { useState } from "react";

export function AccessForm({ app, appName }: { app: string; appName: string }) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy");
    setError("");
    try {
      const res = await fetch("/api/access/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ app, name: f.get("name"), email: f.get("email"), note: f.get("note") }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) { setError(data.error || "That didn't go through. Please try again."); setState("error"); return; }
      setState("done");
    } catch {
      setError("That didn't go through. Please try again.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="request-card" role="status" style={{ display: "block" }}>
        <p className="serif" style={{ margin: 0, fontSize: 30, fontWeight: 600 }}>Request received.</p>
        <p style={{ margin: "10px 0 0", color: "var(--body)" }}>
          I&apos;ll review it and email you a personal link to the full version of {appName}. The link works for 7 days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="request-card" style={{ display: "grid", gap: 18 }}>
      <div style={{ display: "grid", gap: 8 }}>
        <label htmlFor="ac-name" style={{ fontWeight: 600 }}>Your name</label>
        <input id="ac-name" name="name" className="field" required minLength={2} maxLength={120} autoComplete="name" />
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        <label htmlFor="ac-email" style={{ fontWeight: 600 }}>Email address</label>
        <input id="ac-email" name="email" type="email" className="field" required autoComplete="email" placeholder="you@company.com" />
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        <label htmlFor="ac-note" style={{ fontWeight: 600 }}>Why you&apos;d like access <span className="muted" style={{ fontWeight: 400 }}>(optional)</span></label>
        <textarea id="ac-note" name="note" className="field" maxLength={600} rows={3} style={{ paddingBlock: 12, minHeight: 96, borderRadius: 10, resize: "vertical" }} />
      </div>
      {error && <p role="alert" style={{ margin: 0, color: "var(--rest)" }}>{error}</p>}
      <div>
        <button type="submit" className="btn btn-navy" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Request Full Access"}</button>
      </div>
      <p className="muted" style={{ margin: 0, fontSize: 15 }}>Your details are used only to review this request and send you an access link.</p>
    </form>
  );
}
