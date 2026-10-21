import type { Metadata } from "next";
import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { ACCESS_APPS, ADMIN_COOKIE, adminConfigured, ensureAccessSchema, isAccessApp, isAdmin, passLink, type AccessRequest } from "@/lib/access";
import { AdminLogin, RequestActions, SignOut } from "@/components/AdminClient";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const fmt = (s: string | null) => (s ? new Date(s).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }) : "");

export default async function AdminPage() {
  const signedIn = isAdmin((await cookies()).get(ADMIN_COOKIE)?.value);
  if (!signedIn) {
    return (
      <main className="wrap section">
        <p className="label accent">Owner only</p>
        <h1 className="serif h2" style={{ marginBottom: 28 }}>Access requests</h1>
        <AdminLogin configured={adminConfigured()} />
      </main>
    );
  }
  await ensureAccessSchema();
  const rows = (await db()`SELECT * FROM access_requests ORDER BY (status = 'pending') DESC, created_at DESC LIMIT 200`) as AccessRequest[];
  const pending = rows.filter((r) => r.status === "pending").length;
  return (
    <main className="wrap section">
      <div className="section-head">
        <div>
          <p className="label accent">Owner only</p>
          <h1 className="serif h2">Access requests</h1>
          <p className="muted" style={{ margin: "10px 0 0" }}>{pending} waiting · links last 7 days from approval</p>
        </div>
        <SignOut />
      </div>
      {rows.length === 0 && <p className="muted">No requests yet.</p>}
      <div style={{ display: "grid", gap: 14 }}>
        {rows.map((r) => {
          const app = isAccessApp(r.app) ? r.app : null;
          const link = app && r.status === "approved" && r.expires_at ? passLink(app, r.email, new Date(r.expires_at).getTime()) : null;
          return (
            <div key={r.id} className="request-card" style={{ alignItems: "flex-start" }}>
              <div style={{ minWidth: 0, flex: "1 1 360px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                  <span className={`pill ${r.status === "approved" ? "live" : r.status === "declined" ? "rest" : ""}`} style={r.status === "pending" ? { background: "var(--tint)", color: "var(--navy)" } : undefined}>
                    {r.status.toUpperCase()}
                  </span>
                  <span className="label">{app ? ACCESS_APPS[app].name : r.app} · {fmt(r.created_at)}</span>
                </div>
                <p style={{ margin: "10px 0 0", fontSize: 20, fontWeight: 600 }}>{r.name}</p>
                <p style={{ margin: "2px 0 0" }}><a href={`mailto:${r.email}`}>{r.email}</a></p>
                {r.note && <p style={{ margin: "10px 0 0", color: "var(--body)" }}>&ldquo;{r.note}&rdquo;</p>}
                {r.expires_at && r.status === "approved" && <p className="muted" style={{ margin: "8px 0 0", fontSize: 15 }}>Link valid until {fmt(r.expires_at)}</p>}
              </div>
              {app && (
                <RequestActions id={r.id} status={r.status} email={r.email} name={r.name} appName={ACCESS_APPS[app].name} link={link} expires={r.expires_at} />
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
