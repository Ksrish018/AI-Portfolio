import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { db } from "./db";

/** Apps that can be unlocked with a personal access link. */
export const ACCESS_APPS = {
  "funding-radar": { name: "Funding Radar", base: "https://funding-radar-sand.vercel.app", path: "/access" },
  founderbot: { name: "Founderbot", base: "https://founderbot-one.vercel.app", path: "/api/web/access" },
  "freshroots-demand-planner": { name: "Freshroots Demand Planner", base: "https://freshroots-demand-planner-gold.vercel.app", path: "/access" },
  "sprinto-outreach": { name: "Sprinto Outreach", base: "https://sprinto-outreach.vercel.app", path: "/access" },
  "all-in-capital-triage": { name: "All In Capital Triage", base: "https://all-in-capital-three.vercel.app", path: "/access" },
} as const;
export type AccessApp = keyof typeof ACCESS_APPS;
export const isAccessApp = (s: unknown): s is AccessApp => typeof s === "string" && s in ACCESS_APPS;

export const PASS_DAYS = 7;

const b64url = (b: Buffer) => b.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

function secret(): string {
  const s = process.env.ACCESS_SECRET;
  if (!s) throw new Error("ACCESS_SECRET is not set");
  return s;
}

/**
 * A personal access pass: base64url(JSON {app, email, exp}) + "." + HMAC-SHA256.
 * Each app verifies it with the same ACCESS_SECRET, so no database call is needed at the app.
 * Deterministic for a given (app, email, exp), so the admin page can show the same link again.
 */
export function signPass(app: AccessApp, email: string, exp: number): string {
  const payload = b64url(Buffer.from(JSON.stringify({ app, email, exp })));
  const sig = b64url(createHmac("sha256", secret()).update(payload).digest());
  return `${payload}.${sig}`;
}

export function passLink(app: AccessApp, email: string, exp: number): string {
  const a = ACCESS_APPS[app];
  return `${a.base}${a.path}?pass=${encodeURIComponent(signPass(app, email, exp))}`;
}

/* ---------- Admin session (owner only) ---------- */

export const ADMIN_COOKIE = "sk_admin";
const ADMIN_HOURS = 12;

function adminKey(): string | null {
  const pw = process.env.ADMIN_PASSWORD;
  return pw ? `${pw}|${secret()}` : null;
}

export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ACCESS_SECRET);
}

export function checkAdminPassword(given: string): boolean {
  const pw = process.env.ADMIN_PASSWORD || "";
  const a = Buffer.from(given);
  const b = Buffer.from(pw);
  return pw.length > 0 && a.length === b.length && timingSafeEqual(a, b);
}

export function makeAdminSession(now = Date.now()): { value: string; maxAge: number } {
  const key = adminKey();
  if (!key) throw new Error("ADMIN_PASSWORD is not set");
  const exp = now + ADMIN_HOURS * 3600_000;
  const sig = b64url(createHmac("sha256", key).update(`admin.${exp}`).digest());
  return { value: `${exp}.${sig}`, maxAge: ADMIN_HOURS * 3600 };
}

export function isAdmin(cookieValue: string | undefined, now = Date.now()): boolean {
  const key = adminKey();
  if (!key || !cookieValue) return false;
  const [expStr, sig] = cookieValue.split(".");
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < now || !sig) return false;
  const want = b64url(createHmac("sha256", key).update(`admin.${exp}`).digest());
  const a = Buffer.from(sig);
  const b = Buffer.from(want);
  return a.length === b.length && timingSafeEqual(a, b);
}

/* ---------- Storage ---------- */

export type AccessRequest = {
  id: number;
  app: AccessApp;
  name: string;
  email: string;
  note: string | null;
  status: "pending" | "approved" | "declined";
  created_at: string;
  decided_at: string | null;
  expires_at: string | null;
};

let ready: Promise<void> | null = null;
export function ensureAccessSchema(): Promise<void> {
  if (!ready) {
    ready = db()`CREATE TABLE IF NOT EXISTS access_requests (
      id bigserial PRIMARY KEY,
      app text NOT NULL,
      name text NOT NULL,
      email text NOT NULL,
      note text,
      status text NOT NULL DEFAULT 'pending',
      created_at timestamptz NOT NULL DEFAULT now(),
      decided_at timestamptz,
      expires_at timestamptz
    )`.then(() => undefined).catch((e) => { ready = null; throw e; });
  }
  return ready;
}

/* ---------- Owner notification (Resend, sent only to the owner's own inbox) ---------- */

export async function notifyOwner(r: { app: AccessApp; name: string; email: string; note: string | null }, adminUrl: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.OWNER_EMAIL;
  if (!key || !to) return false;
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const appName = ACCESS_APPS[r.app].name;
  const html = `<p><strong>${esc(r.name)}</strong> (${esc(r.email)}) asked for full access to <strong>${appName}</strong>.</p>`
    + (r.note ? `<p>Their note: ${esc(r.note)}</p>` : "")
    + `<p><a href="${adminUrl}">Review it on your admin page</a></p>`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "onboarding@resend.dev",
        to: [to],
        subject: `Access request: ${appName} from ${r.name}`,
        html,
        text: `${r.name} (${r.email}) asked for full access to ${appName}.${r.note ? `\nNote: ${r.note}` : ""}\nReview: ${adminUrl}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("owner notification refused", res.status, (await res.text()).slice(0, 300));
    return res.ok;
  } catch (e) {
    console.error("owner notification failed", e);
    return false;
  }
}
