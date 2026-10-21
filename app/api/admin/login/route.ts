import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminConfigured, checkAdminPassword, makeAdminSession } from "@/lib/access";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!adminConfigured()) return Response.json({ error: "The admin password has not been set yet." }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { password?: unknown } | null;
  const password = typeof body?.password === "string" ? body.password : "";
  if (!checkAdminPassword(password)) {
    await new Promise((r) => setTimeout(r, 800));
    return Response.json({ error: "Wrong password." }, { status: 401 });
  }
  const s = makeAdminSession();
  (await cookies()).set(ADMIN_COOKIE, s.value, { httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: s.maxAge });
  return Response.json({ ok: true });
}

export async function DELETE() {
  (await cookies()).delete(ADMIN_COOKIE);
  return Response.json({ ok: true });
}
