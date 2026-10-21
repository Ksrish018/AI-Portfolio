import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Engraving } from "@/components/Engraving";
import { StatusTag } from "@/components/Plate";
import { RequestButton } from "@/components/RequestButton";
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

export default async function PiecePage({ params }: Params) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const no = pieceNo(p.slug);
  const total = String(projects.length).padStart(2, "0");

  return (
    <>
      <Header />
      <main>
        <div className="wrap crumbs">
          <Link href={`/#piece-${p.slug}`} className="caps back">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M15 9H4M8 5 4 9l4 4" fill="none" stroke="currentColor" strokeWidth="1" /></svg>
            The collection
          </Link>
          <span className="mono muted" style={{ fontSize: 11 }}>N° {no} / {total}</span>
        </div>

        <section className="p-hero">
          <div className="emblem-big" aria-hidden="true"><Engraving motif={p.motif} turns={p.turns} draw={false} /></div>
          <div className="wrap p-hero-inner">
            <p className="caps eyebrow in">Piece N° {no} · {p.label}</p>
            <h1 className="didone in d2">{p.name}</h1>
            <p className="didone kicker in d3">{p.kicker}</p>
            <div className="in d3" style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", marginTop: 48 }}>
              {p.live ? (
                <a className="btn btn-noir" href={p.url} target="_blank" rel="noopener noreferrer">{p.cta}<span className="sr-only"> (opens in a new tab)</span></a>
              ) : (
                <RequestButton slug={p.slug} />
              )}
              <StatusTag live={p.live} />
            </div>
            {p.note && <p className="note" style={{ marginTop: 20 }}>{p.note}</p>}
          </div>
        </section>

        <section className="wrap section">
          <div className="brief">
            <div className="reveal" style={{ flex: "0 1 300px" }}><p className="caps gold" style={{ margin: 0, fontSize: 11 }}>The brief</p></div>
            <div className="reveal" style={{ flex: "1 1 560px", minWidth: 0 }}>
              <p className="didone lead">{p.brief}</p>
              <p className="muted" style={{ margin: "30px 0 0", fontSize: 17, lineHeight: 1.75, maxWidth: 680 }}>{p.briefMore}</p>
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap section">
            <p className="caps reveal eyebrow">How it works</p>
            <h2 className="didone reveal" style={{ margin: "0 0 64px", fontSize: "clamp(42px, 5vw, 80px)", lineHeight: 1.02 }}>
              {["Three", "Four", "Five", "Six"][p.steps.length - 3] ?? p.steps.length} steps, <em>start to finish.</em>
            </h2>
            <div className="steps">
              {p.steps.map((s) => (
                <div key={s.tag} className="reveal step">
                  <p className="mono t">{s.tag.toUpperCase()}</p>
                  <h3 className="didone">{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap section">
          <div className="split">
            <div className="reveal">
              <p className="caps gold" style={{ margin: "0 0 20px", fontSize: 11 }}>Built to achieve</p>
              <p className="didone" style={{ margin: 0, fontSize: "clamp(30px, 3.4vw, 48px)", lineHeight: 1.2 }}>{p.outcome}</p>
              <div className="chips" style={{ marginTop: 32 }}>{p.proof.map((c) => <span key={c} className="chip">{c}</span>)}</div>
            </div>
            <div className="reveal" style={{ maxWidth: 440 }}>
              <div className="plate" style={{ padding: 32 }}>
                <span className="crop tl" /><span className="crop tr" /><span className="crop bl" /><span className="crop br" />
                <Engraving motif={p.motif} turns={p.turns} />
                <p className="didone motto">{p.motto}</p>
              </div>
            </div>
          </div>
          {p.facts.length > 0 && (
            <div className="reveal stats rule-top">
              {p.facts.map((f) => (
                <div key={f.label} className="stat"><p className="didone n">{f.value}</p><p className="caps l">{f.label}</p></div>
              ))}
            </div>
          )}
        </section>

        <section className="next-band">
          <div className="wrap next-inner">
            <div>
              <p className="caps" style={{ margin: "0 0 14px", fontSize: 10, color: "var(--or-dark)" }}>Made with</p>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.75, maxWidth: 640, color: "#e4dccd" }}>{p.stack}</p>
            </div>
            <Link className="btn btn-ghost-dark" href={`/work/${next.slug}`}>Next · N° {pieceNo(next.slug)} {next.name}</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
