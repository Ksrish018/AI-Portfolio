import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { ADMIN_COOKIE, PASS_DAYS, ensureAccessSchema, isAccessApp, isAdmin, passLink } from "@/lib/access";

export const dynamic = "force-dynamic";

/** Owner approves or declines a request. Approving returns the personal link. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isAdmin((await cookies()).get(ADMIN_COOKIE)?.value)) return Response.json({ error: "Sign in first." }, { status: 401 });
  const { id } = await params;
  const rid = Number(id);
  const body = (await req.json().catch(() => null)) as { action?: unknown } | null;
  const action = body?.action;
  if (!Number.isInteger(rid) || (action !== "approve" && action !== "decline")) return Response.json({ error: "Bad request" }, { status: 400 });
  await ensureAccessSchema();
  const q = db();
  const rows = (await q`SELECT app, email FROM access_requests WHERE id = ${rid}`) as { app: string; email: string }[];
  const r = rows[0];
  if (!r || !isAccessApp(r.app)) return Response.json({ error: "Not found" }, { status: 404 });
  if (action === "decline") {
    await q`UPDATE access_requests SET status = 'declined', decided_at = now(), expires_at = NULL WHERE id = ${rid}`;
    return Response.json({ ok: true });
  }
  const exp = Date.now() + PASS_DAYS * 86_400_000;
  await q`UPDATE access_requests SET status = 'approved', decided_at = now(), expires_at = ${new Date(exp).toISOString()} WHERE id = ${rid}`;
  return Response.json({ ok: true, link: passLink(r.app, r.email, exp), expires: new Date(exp).toISOString() });
}
