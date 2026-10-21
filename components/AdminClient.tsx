"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLogin({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (!configured) {
    return <p className="request-card" style={{ display: "block" }}>The admin password hasn&apos;t been set yet. Add <code>ADMIN_PASSWORD</code> in Vercel, then redeploy.</p>;
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const password = new FormData(e.currentTarget).get("password");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    setBusy(false);
    if (res.ok) router.refresh();
    else setError(((await res.json().catch(() => ({}))) as { error?: string }).error || "Sign-in failed.");
  }
  return (
    <form onSubmit={submit} className="request-card" style={{ display: "grid", gap: 14, maxWidth: 460 }}>
      <label htmlFor="admin-pw" style={{ fontWeight: 600 }}>Admin password</label>
      <input id="admin-pw" name="password" type="password" className="field" required autoComplete="current-password" />
      {error && <p role="alert" style={{ margin: 0, color: "var(--rest)" }}>{error}</p>}
      <div><button className="btn btn-dark" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button></div>
    </form>
  );
}

export function SignOut() {
  const router = useRouter();
  return (
    <button className="btn btn-outline" onClick={async () => { await fetch("/api/admin/login", { method: "DELETE" }); router.refresh(); }}>Sign out</button>
  );
}

function mailto(email: string, name: string, appName: string, link: string, expires: string) {
  const subject = `Your access to ${appName}`;
  const body = `Hi ${name.split(" ")[0]},\n\nThanks for your interest in ${appName}. Here is your personal link to the full version:\n\n${link}\n\nIt works until ${new Date(expires).toDateString()}.\n\nBest,\nSrish Kulkarni`;
  return `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function RequestActions({ id, status, email, name, appName, link, expires }: { id: number; status: string; email: string; name: string; appName: string; link: string | null; expires: string | null }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  async function act(action: "approve" | "decline") {
    setBusy(true);
    await fetch(`/api/admin/requests/${id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action }) });
    setBusy(false);
    router.refresh();
  }
  if (status === "approved" && link && expires) {
    const expired = new Date(expires).getTime() < Date.now();
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
        <a className="btn btn-navy" href={mailto(email, name, appName, link, expires)}>Email it</a>
        <button className="btn btn-outline" onClick={async () => { await navigator.clipboard.writeText(link); setCopied(true); }}>{copied ? "Copied" : "Copy link"}</button>
        <button className="btn btn-outline" disabled={busy} onClick={() => act("approve")}>{expired ? "Renew 7 days" : "Extend 7 days"}</button>
      </div>
    );
  }
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      <button className="btn btn-navy" disabled={busy} onClick={() => act("approve")}>Approve</button>
      {status === "pending" && <button className="btn btn-outline" disabled={busy} onClick={() => act("decline")}>Decline</button>}
    </div>
  );
}
