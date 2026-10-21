"use client";

import { useCallback, useEffect, useState } from "react";

const EVENT = "piece-requested";
const key = (slug: string) => `requested:${slug}`;

function readFlag(slug: string): boolean {
  try { return window.localStorage.getItem(key(slug)) === "1"; } catch { return false; }
}
function writeFlag(slug: string) {
  try { window.localStorage.setItem(key(slug), "1"); } catch { /* storage unavailable: the server still dedupes */ }
}

/** "Request it" for a resting piece. Records one request per visitor and shows the running count. */
export function RequestButton({ slug, showCount = true }: { slug: string; showCount?: boolean }) {
  const [count, setCount] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/requests", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { counts: Record<string, number> };
      setCount(data.counts[slug] ?? 0);
    } catch { /* count stays hidden */ }
  }, [slug]);

  useEffect(() => {
    setDone(readFlag(slug));
    load();
    const onRequested = (e: Event) => {
      if ((e as CustomEvent<string>).detail === slug) { setDone(true); load(); }
    };
    window.addEventListener(EVENT, onRequested);
    return () => window.removeEventListener(EVENT, onRequested);
  }, [slug, load]);

  async function request() {
    if (done || busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      if (!res.ok) throw new Error();
      const data = (await res.json()) as { count: number };
      setCount(data.count);
      setDone(true);
      writeFlag(slug);
      window.dispatchEvent(new CustomEvent(EVENT, { detail: slug }));
    } catch {
      setError("That didn't go through. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <span style={{ display: "inline-flex", flexWrap: "wrap", alignItems: "center", gap: "10px 16px" }}>
      <button type="button" className={`btn ${done ? "btn-fait" : "btn-noir"}`} onClick={request} disabled={busy} aria-live="polite">
        {done ? "Requested · thank you" : busy ? "Sending…" : "Request it"}
      </button>
      {showCount && count !== null && (
        <span className="mono" style={{ fontSize: 11, color: "var(--taupe)" }}>
          {count === 1 ? "1 REQUEST SO FAR" : `${count} REQUESTS SO FAR`}
        </span>
      )}
      {error && <span role="alert" style={{ fontSize: 14, color: "#8a2b22" }}>{error}</span>}
    </span>
  );
}
