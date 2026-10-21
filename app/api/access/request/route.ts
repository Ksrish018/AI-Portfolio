import { db } from "@/lib/db";
import { ensureAccessSchema, isAccessApp, notifyOwner } from "@/lib/access";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

/** A visitor asks for full access to one app. One open request per app and email. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const app = body?.app;
  const name = typeof body?.name === "string" ? body.name.trim().slice(0, 120) : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const note = typeof body?.note === "string" && body.note.trim() ? body.note.trim().slice(0, 600) : null;
  if (!isAccessApp(app) || name.length < 2 || !EMAIL.test(email) || email.length > 254) {
    return Response.json({ error: "Please check your name and email." }, { status: 400 });
  }
  try {
    await ensureAccessSchema();
    const q = db();
    const open = (await q`SELECT id FROM access_requests WHERE app = ${app} AND email = ${email} AND status = 'pending' LIMIT 1`) as { id: number }[];
    if (open.length) return Response.json({ ok: true, duplicate: true });
    const recent = (await q`SELECT count(*)::int AS n FROM access_requests WHERE created_at > now() - interval '1 hour'`) as { n: number }[];
    if ((recent[0]?.n ?? 0) > 30) return Response.json({ error: "Too many requests right now. Please try again later." }, { status: 429 });
    await q`INSERT INTO access_requests (app, name, email, note) VALUES (${app}, ${name}, ${email}, ${note})`;
    const origin = new URL(req.url).origin;
    await notifyOwner({ app, name, email, note }, `${origin}/admin`);
    return Response.json({ ok: true });
  } catch (e) {
    console.error("access request failed", e);
    return Response.json({ error: "Could not save your request. Please try again." }, { status: 503 });
  }
}
