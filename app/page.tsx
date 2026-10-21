import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Wallpaper } from "@/components/Engraving";
import { Plate, StatusTag } from "@/components/Plate";
import { RequestButton } from "@/components/RequestButton";
import { NotifyForm } from "@/components/NotifyForm";
import { liveCount, pieceNo, projects, restingCount, restingSlugs } from "@/lib/projects";

const tickerItems = [
  "SUTRANET — IDEAS FROM 23 AUTHORS",
  "FUNDING RADAR — 20 SOURCES READ AT 06:00",
  "AANGAN — 39 / 39 TEST CALLS ROUTED",
  "MATCHFLIX — 30 TITLES, ONE MATCH",
  "HIREUP — 3 SCORING PASSES PER CV",
  "FOUNDERBOT — 113 TESTS PASSING",
];

const Arrow = () => (
  <svg className="arrow" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4 10h11M11 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1" />
  </svg>
);

export default function Home() {
  const resting = projects.filter((p) => !p.live);
  return (
    <>
      <Header />
      <main>
        <section id="top" className="hero">
          <div className="wrap hero-grid" aria-hidden="true"><span /><span /><span /><span /><span /><span /></div>
          <div className="hero-wall" aria-hidden="true">
            <div className="wall-scroll" style={{ width: "100%", height: "100%" }}>
              <Wallpaper plotted />
            </div>
          </div>
          <div className="wrap hero-copy">
            <p className="caps in eyebrow" style={{ marginBottom: 34 }}>Collection · Autumn 2026 · Nine pieces</p>
            <h1 className="didone in d2">Software,<br /><em>made to measure.</em></h1>
            <p className="lede in d3">
              Nine products, each built around one person&apos;s real problem: a fund partner, a design studio, a founder, a hiring manager. {liveCount === 9 ? "All are" : `${liveCount} are`} live today.
            </p>
            <div className="in d3 actions center" style={{ marginTop: 48 }}>
              <a className="btn btn-noir" href="#collection">View the collection</a>
              <a className="btn btn-ligne" href="#contact">Write to me</a>
            </div>
          </div>
          <div className="wrap mono hero-meta" aria-hidden="true">
            <span>STATUS — {liveCount} LIVE / {restingCount} RESTING</span>
            <span>LAST CHECKED — 18.10.2026</span>
            <span>BUILT WITH — GEMINI · VERCEL · SUPABASE · NEON</span>
          </div>
        </section>

        <div className="ticker" aria-label="Facts from the live products">
          <div className="ticker-track mono">
            {[...tickerItems, ...tickerItems].map((t, i) => (
              <span key={i} style={{ display: "contents" }}>
                <span aria-hidden={i >= tickerItems.length}>{t}</span>
                <span className="sep" aria-hidden="true">◆</span>
              </span>
            ))}
          </div>
        </div>

        <section className="wrap section" style={{ textAlign: "center", paddingBottom: 70 }}>
          <p className="caps reveal eyebrow">The house rule</p>
          <p className="didone reveal" style={{ margin: "0 auto", fontSize: "clamp(30px, 4vw, 56px)", lineHeight: 1.2, maxWidth: 1040 }}>
            Code does the scoring. The model writes the words. <em>A person approves what leaves.</em>
          </p>
          <div className="reveal stats rule-top">
            <div className="stat"><p className="didone n">9</p><p className="caps l">Products built</p></div>
            <div className="stat"><p className="didone n">{liveCount}</p><p className="caps l">Live today</p></div>
            <div className="stat"><p className="didone n">276</p><p className="caps l">Automated tests</p></div>
            <div className="stat"><p className="didone n">0</p><p className="caps l">Messages sent unapproved</p></div>
          </div>
        </section>

        <section id="collection" className="wrap" style={{ paddingBlock: "80px 30px", scrollMarginTop: 90 }}>
          <div className="reveal" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24, marginBottom: 36 }}>
            <h2 className="didone h2">The <em>collection</em></h2>
            <p className="caps muted" style={{ margin: 0, fontSize: 10 }}>Index · nine pieces</p>
          </div>
          <ul className="reveal rule-top" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {projects.map((p) => (
              <li key={p.slug}>
                <a className="index-row" href={`#piece-${p.slug}`}>
                  <span className="mono muted" style={{ fontSize: 12 }}>N° {pieceNo(p.slug)}</span>
                  <span className="didone nm">{p.name}</span>
                  <span className="hide-sm muted" style={{ fontSize: 15 }}>{p.context}</span>
                  <span className="hide-sm"><StatusTag live={p.live} /></span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap" style={{ paddingBlock: "40px 60px" }}>
          {projects.map((p) => (
            <article key={p.slug} id={`piece-${p.slug}`} className="reveal piece">
              <div className="piece-text">
                <p className="caps eyebrow" style={{ fontSize: 10, marginBottom: 26 }}>Piece N° {pieceNo(p.slug)} · {p.label}</p>
                <h3 className="didone">{p.name}</h3>
                <p className="didone kicker">{p.kicker}</p>
                <p className="what">{p.what}</p>
                <div className="outcome">
                  <p className="caps gold" style={{ margin: "0 0 12px", fontSize: 10 }}>Built to achieve</p>
                  <p>{p.outcome}</p>
                </div>
                <div className="chips">{p.proof.map((c) => <span key={c} className="chip">{c}</span>)}</div>
                <div className="piece-actions">
                  {p.live ? (
                    <>
                      <a className="btn btn-noir" href={p.url} target="_blank" rel="noopener noreferrer">{p.cta}<span className="sr-only"> {p.name} (opens in a new tab)</span></a>
                      <Link className="btn btn-ligne" href={`/work/${p.slug}`}>The full story</Link>
                    </>
                  ) : (
                    <>
                      <RequestButton slug={p.slug} />
                      <Link className="btn btn-ligne" href={`/work/${p.slug}`}>The full story</Link>
                    </>
                  )}
                </div>
                {(p.note || p.host) && <p className="note" style={{ marginTop: 18 }}>{p.live ? <span className="mono host">{p.host}</span> : null}{p.live && p.note ? " · " : ""}{p.note}</p>}
              </div>
              <div className="piece-plate"><Plate p={p} /></div>
            </article>
          ))}
        </section>

        <section id="method" className="band" style={{ scrollMarginTop: 90 }}>
          <div className="wrap section">
            <p className="caps reveal eyebrow">Method</p>
            <h2 className="didone reveal h2" style={{ maxWidth: 900, fontSize: "clamp(44px, 5.4vw, 84px)" }}>Three rules, <em>applied to every piece.</em></h2>
            <div className="rules">
              <div className="reveal rule"><p className="didone num">I</p><h3 className="didone">Code does the scoring.</h3><p>Totals, thresholds and decisions are calculated, so the same input always gives the same answer.</p></div>
              <div className="reveal rule"><p className="didone num">II</p><h3 className="didone">A person approves every message.</h3><p>Emails are saved as drafts, posts wait for approval, and no candidate is rejected without someone seeing it.</p></div>
              <div className="reveal rule"><p className="didone num">III</p><h3 className="didone">Every claim is tested.</h3><p>Backtests against past hires, labelled call sets, cost per call, and 276 automated tests.</p></div>
            </div>
          </div>
        </section>

        <section id="on-request" className="wrap section" style={{ scrollMarginTop: 90 }}>
          <div className="split">
            <div className="reveal">
              <p className="caps eyebrow">On request</p>
              <h2 className="didone h2" style={{ fontSize: "clamp(44px, 5.4vw, 84px)" }}>Resting <em>pieces.</em></h2>
              <p className="muted" style={{ margin: "28px 0 0", fontSize: 18, lineHeight: 1.75, maxWidth: 520 }}>
                Some products are offline because a free database is paused or a hosting limit was reached. Request one and it moves up the list. The most requested come back first.
              </p>
            </div>
            <div className="reveal">
              {resting.length === 0 ? (
                <p className="muted">Every piece is live right now.</p>
              ) : (
                resting.map((r) => (
                  <div key={r.slug} className="request-card">
                    <div>
                      <p className="mono gold" style={{ margin: 0, fontSize: 11 }}>N° {pieceNo(r.slug)} · RESTING</p>
                      <p className="didone" style={{ margin: "10px 0 0", fontSize: 36, lineHeight: 1.1 }}>{r.name}</p>
                      <p className="muted" style={{ margin: "8px 0 0", fontSize: 15 }}>{r.note}</p>
                    </div>
                    <RequestButton slug={r.slug} />
                  </div>
                ))
              )}
              {resting.length > 0 && <NotifyForm slugs={restingSlugs} />}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
