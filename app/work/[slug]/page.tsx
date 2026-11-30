import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Engraving } from "@/components/Engraving";
import { CountUp, StatusPill } from "@/components/Plate";
import { RequestButton } from "@/components/RequestButton";
import { highlights } from "@/lib/highlights";
import { pieceNo, projects } from "@/lib/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.name, description: p.kicker };
}

const words = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven"];

export default async function PiecePage({ params }: Params) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const no = pieceNo(p.slug);
  const panels = p.steps.length;

  return (
    <>
      <Header />
      <main>
        <div className="wrap crumbs">
          <Link href={`/#piece-${p.slug}`} className="back">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M15 9H4M8 5 4 9l4 4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
            All work
          </Link>
          <span className="label">N° {no} of {String(projects.length).padStart(2, "0")}</span>
        </div>

        <section className="wrap p-hero">
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 14px" }}>
              <p className="label accent reveal">N° {no} · {p.label}</p>
              <StatusPill live={p.live} />
            </div>
            <h1 className="serif reveal">{p.name}</h1>
            <p className="serif kicker reveal">{p.kicker}</p>
            <div className="actions reveal">
              {p.live ? (
                <a className="btn btn-navy" href={p.url} target="_blank" rel="noopener noreferrer">
                  {p.cta === "Visit" ? `Visit ${p.name}` : p.cta} ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <RequestButton slug={p.slug} />
              )}
            </div>
            {p.note && (
              <p className="reveal" style={{ margin: "16px 0 0", fontSize: 16, color: "var(--muted)" }}>
                {p.note}
                {p.access && <> <Link href={`/access?app=${p.slug}`} style={{ color: "var(--ink)", textDecoration: "underline", textUnderlineOffset: 3 }}>Request full access</Link></>}
              </p>
            )}
          </div>
          <div className="art reveal">
            <Engraving motif={p.motif} draw={false} />
            <div className="facts2">
              <div><p className="label">Made for</p><p className="v">{p.context}</p></div>
              <div><p className="label">Made with</p><p className="v">{p.stack}</p></div>
            </div>
          </div>
        </section>

        <section className="wrap section rule-top" style={{ borderTopWidth: 1, borderColor: "var(--line)" }}>
          <div className="brief">
            <p className="label accent reveal">The brief</p>
            <div className="reveal">
              <p className="serif lead">{p.brief}</p>
              <p className="more">{p.briefMore}</p>
            </div>
          </div>
        </section>

        {highlights[p.slug] && (
          <section className="wrap section rule-top" style={{ borderTopWidth: 1, borderColor: "var(--line)" }} aria-label="Highlights">
            <p className="label accent reveal">Highlights</p>
            <ul className="hl reveal">
              {highlights[p.slug].map((h) => {
                const [tag, text] = h.split("|");
                return <li key={h}><span className="label">{tag}</span><span>{text}</span></li>;
              })}
            </ul>
          </section>
        )}

        <section className="pin" aria-label="How it works" style={{ ["--pin-h" as string]: `${1100 + panels * 260}px` }}>
          <div className="pin-sticky">
            <div className="wrap">
              <p className="label accent">How it works</p>
              <h2 className="serif h2" style={{ marginBottom: 36 }}>{words[panels] ?? panels} steps, start to finish.</h2>
            </div>
            <div className="track">
              {p.steps.map((s, k) => (
                <div key={s.tag} className="panel">
                  <p className="label accent tag">{String(k + 1).padStart(2, "0")} · {s.tag}</p>
                  <h3 className="serif">{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap section">
          <div className="split">
            <div className="reveal">
              <p className="label accent">Built to achieve</p>
              <p className="serif" style={{ margin: "14px 0 0", fontSize: "clamp(30px, 3.4vw, 46px)", lineHeight: 1.2, fontWeight: 600 }}>{p.outcome}</p>
              <div className="chips" style={{ marginTop: 26 }}>{p.proof.map((c) => <span key={c} className="chip">{c}</span>)}</div>
            </div>
            <div className="reveal" style={{ display: "flex", justifyContent: "center" }}>
              <div style={{ width: "100%", maxWidth: 360 }}><Engraving motif={p.motif} /></div>
            </div>
          </div>
          {p.facts.length > 0 && (
            <div className="numbers rule-top reveal" style={{ marginTop: 64 }}>
              {p.facts.map((f) => (
                <div key={f.label}><p className="serif n"><CountUp value={f.value} /></p><p className="l">{f.label}</p></div>
              ))}
            </div>
          )}
        </section>

        <section style={{ background: "var(--tint)", borderTop: "1px solid var(--line)" }}>
          <div className="wrap" style={{ paddingBlock: 64, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
            <div>
              <p className="label">Next</p>
              <p className="serif" style={{ margin: "6px 0 0", fontSize: 34, fontWeight: 600 }}>N° {pieceNo(next.slug)} · {next.name}</p>
            </div>
            <Link className="btn btn-dark" href={`/work/${next.slug}`}>Read the next case study →</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
