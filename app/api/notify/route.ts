import { db, ensureSchema } from "@/lib/db";
import { restingSlugs } from "@/lib/projects";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

/** Stores an email to notify when a resting piece returns. Emails are never returned by any endpoint. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { email?: unknown; slugs?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const slugs = Array.isArray(body?.slugs) ? body.slugs.filter((s): s is string => typeof s === "string" && restingSlugs.includes(s)) : [];
  if (!EMAIL.test(email) || email.length > 254 || slugs.length === 0) {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  try {
    await ensureSchema();
    const q = db();
    for (const slug of slugs.slice(0, 9)) {
      await q`INSERT INTO notify_requests (slug, email) VALUES (${slug}, ${email}) ON CONFLICT (slug, email) DO NOTHING`;
    }
    return Response.json({ ok: true });
  } catch (e) {
    console.error("notify POST failed", e);
    return Response.json({ error: "Could not save" }, { status: 503 });
  }
}
