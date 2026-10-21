import { db, ensureSchema, visitorId } from "@/lib/db";
import { restingSlugs } from "@/lib/projects";

export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

async function counts(): Promise<Record<string, number>> {
  const rows = (await db()`SELECT slug, count(*)::int AS n FROM live_requests GROUP BY slug`) as { slug: string; n: number }[];
  const out: Record<string, number> = Object.fromEntries(restingSlugs.map((s) => [s, 0]));
  for (const r of rows) if (r.slug in out) out[r.slug] = r.n;
  return out;
}

/** Public request counts for each resting piece. */
export async function GET() {
  try {
    await ensureSchema();
    return Response.json({ counts: await counts() }, { headers: noStore });
  } catch (e) {
    console.error("requests GET failed", e);
    return Response.json({ error: "Counts unavailable" }, { status: 503, headers: noStore });
  }
}

/** Records one request per visitor for a resting piece. Repeats are ignored, not double-counted. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { slug?: unknown } | null;
  const slug = typeof body?.slug === "string" ? body.slug : "";
  if (!restingSlugs.includes(slug)) {
    return Response.json({ error: "Unknown piece" }, { status: 400, headers: noStore });
  }
  try {
    await ensureSchema();
    const q = db();
    await q`INSERT INTO live_requests (slug, visitor) VALUES (${slug}, ${visitorId(req)}) ON CONFLICT (slug, visitor) DO NOTHING`;
    const rows = (await q`SELECT count(*)::int AS n FROM live_requests WHERE slug = ${slug}`) as { n: number }[];
    return Response.json({ ok: true, count: rows[0]?.n ?? 0 }, { headers: noStore });
  } catch (e) {
    console.error("requests POST failed", e);
    return Response.json({ error: "Could not save" }, { status: 503, headers: noStore });
  }
}
