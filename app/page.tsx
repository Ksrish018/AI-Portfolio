import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CountUp, ProjectCard, StatusPill } from "@/components/Plate";
import { RequestButton } from "@/components/RequestButton";
import { NotifyForm } from "@/components/NotifyForm";
import { liveCount, pieceNo, projects, restingSlugs } from "@/lib/projects";

const rules = [
  { no: "I", title: "Code Does the Scoring.", text: "Totals, thresholds, and decisions are calculated in code to ensure consistent, reproducible outcomes. AI interprets and generates; software enforces the rules." },
  { no: "II", title: "Humans Approve Every Message.", text: "Emails remain drafts, posts require approval, and no candidate is rejected without human review." },
  { no: "III", title: "Every Claim Is Tested.", text: "Validation includes backtesting against historical hiring data, labelled call datasets, cost-per-call analysis, and 276 automated tests across the portfolio." },
  { no: "IV", title: "Built Around a Real User.", text: "Every project starts with a specific user and a real workflow, from a fund partner’s morning routine to a design studio’s incoming calls and a founder’s working notes." },
];

export default function Home() {
  const resting = projects.filter((p) => !p.live);
  return (
    <>
      <Header />
      <main className="page">
        <section id="intro" className="wrap hero">
          <div>
            <p className="label accent reveal">Portfolio · {projects.length} products · {liveCount} live</p>
            <h1 className="serif reveal" style={{ marginTop: 18 }}>Software built around real problems</h1>
            <p className="lede reveal">
              Thirteen AI-powered products built for fund partners, design studios, founders, hiring managers, demand planners, growth teams and events agencies. Each combines code-driven evaluation, AI-generated content, and human approval to ensure reliable, high-quality outputs.
            </p>
            <div className="actions reveal">
              <a className="btn btn-navy" href="#work">See the work</a>
              <a className="btn btn-outline" href="#contact">Write to me</a>
            </div>
          </div>
          <nav className="index-panel reveal" aria-label="The collection">
            <div className="top">
              <p className="label">The collection</p>
              <span className="pill live"><span className="dot" />{liveCount} LIVE</span>
            </div>
            <ol>
              {projects.map((p) => (
                <li key={p.slug}>
                  <a href={`#piece-${p.slug}`}>
                    <span className="no">{pieceNo(p.slug)}</span>
                    <span>{p.name}</span>
                    <StatusPill live={p.live} />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </section>

        <div className="wrap with-rail">
          <nav className="rail" aria-label="Chapters">
            <p className="label accent" style={{ marginBottom: 12 }}>Chapters</p>
            <a className="r-numbers" href="#numbers"><span className="bar" />In numbers</a>
            <a className="r-work" href="#work"><span className="bar" />The collection</a>
            <a className="r-method" href="#method"><span className="bar" />Method</a>
            <a className="r-request" href="#on-request"><span className="bar" />On request</a>
          </nav>

          <div style={{ minWidth: 0 }}>
            <section id="numbers" className="section">
              <p className="label accent reveal">In numbers</p>
              <div className="numbers rule-top reveal" style={{ marginTop: 18 }}>
                <div><p className="serif n"><CountUp value={String(projects.length)} /></p><p className="l">Products built</p></div>
                <div><p className="serif n"><CountUp value={String(liveCount)} /></p><p className="l">Live today</p></div>
                <div><p className="serif n"><CountUp value="276" /></p><p className="l">Automated tests</p></div>
                <div><p className="serif n" style={{ color: "var(--navy)" }}><CountUp value="0" /></p><p className="l">Messages sent without human approval</p></div>
              </div>
            </section>

            <section id="work" className="section" style={{ paddingTop: 0 }}>
              <div className="section-head reveal">
                <div>
                  <p className="label accent">The collection</p>
                  <h2 className="serif h2">Thirteen Pieces, One Principle: Humans Make the Final Call.</h2>
                </div>
              </div>
              <div className="stack">
                {projects.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}
              </div>
            </section>

            <div id="method" style={{ scrollMarginTop: 16 }}>
            <section className="pin" aria-label="Method" style={{ ["--pin-h" as string]: "2000px", borderRadius: 20, overflow: "clip" }}>
              <div className="pin-sticky" style={{ containerType: "inline-size" }}>
                <div style={{ padding: "0 clamp(20px, 3vw, 40px)" }}>
                  <p className="label accent">Method</p>
                  <h2 className="serif h2" style={{ marginBottom: 36 }}>Four Rules, Applied to Every Piece</h2>
                </div>
                <div className="track" style={{ paddingInline: "clamp(20px, 3vw, 40px)", ["--shift" as string]: "calc(-100% + 100cqw)" }}>
                  {rules.map((r) => (
                    <div key={r.no} className="panel">
                      <p className="serif rule-no">{r.no}</p>
                      <h3 className="serif">{r.title}</h3>
                      <p>{r.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
            </div>

            <section id="on-request" className="section">
              <div className="split">
                <div className="reveal">
                  <p className="label accent">On request</p>
                  <h2 className="serif h2">Resting Pieces</h2>
                  <p style={{ margin: "22px 0 0", fontSize: 19, lineHeight: 1.7, color: "var(--body)", maxWidth: 540 }}>
                    Some projects are temporarily offline due to database availability or hosting limits. Request a project to help prioritise its return. The most requested projects come back first.
                  </p>
                </div>
                <div className="reveal">
                  {resting.length === 0 ? (
                    <p className="muted">Every piece is live right now.</p>
                  ) : (
                    resting.map((r) => (
                      <div key={r.slug} className="request-card">
                        <div>
                          <p className="label">N° {pieceNo(r.slug)} · Resting</p>
                          <p className="serif" style={{ margin: "8px 0 0", fontSize: 32, fontWeight: 600, lineHeight: 1.15 }}>{r.name}</p>
                          <p style={{ margin: "6px 0 0", fontSize: 16, color: "var(--muted)" }}>{r.note}</p>
                        </div>
                        <RequestButton slug={r.slug} />
                      </div>
                    ))
                  )}
                  {resting.length > 0 && <NotifyForm slugs={restingSlugs} />}
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
