import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { createHash } from "node:crypto";

let sql: NeonQueryFunction<false, false> | null = null;
let ready: Promise<void> | null = null;

export function db(): NeonQueryFunction<false, false> {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  if (!sql) sql = neon(url);
  return sql;
}

/** Creates the two tables on first use. Safe to call on every request. */
export function ensureSchema(): Promise<void> {
  if (!ready) {
    const q = db();
    ready = (async () => {
      await q`CREATE TABLE IF NOT EXISTS live_requests (
        id bigserial PRIMARY KEY,
        slug text NOT NULL,
        visitor text NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        UNIQUE (slug, visitor)
      )`;
      await q`CREATE TABLE IF NOT EXISTS notify_requests (
        id bigserial PRIMARY KEY,
        slug text NOT NULL,
        email text NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        UNIQUE (slug, email)
      )`;
    })().catch((e) => { ready = null; throw e; });
  }
  return ready;
}

/** A salted hash of the visitor's IP and browser, so one visitor counts once. The raw IP is never stored. */
export function visitorId(req: Request): string {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const ua = req.headers.get("user-agent") || "";
  return createHash("sha256").update(`${process.env.REQUEST_SALT || "atelier"}|${ip}|${ua}`).digest("hex");
}
