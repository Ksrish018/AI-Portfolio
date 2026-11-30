import type { Metadata } from "next";
import Link from "next/link";
import { Bar, Foot } from "@/components/v2/Bits";
import { cases } from "@/lib/cases";
import { basilParser, basilPipeline, checkedOn, top5 } from "@/lib/top5";
import { v2fonts } from "@/lib/v2fonts";
import "../v2.css";

export const metadata: Metadata = {
  title: "AI Build Portfolio · Top 5 Builds",
  description: "Five AI builds with live links, public repositories, verified test results and component maps.",
  robots: { index: false, follow: false },
};

export default function Top5() {
  return (
    <div className={`v2 ${v2fonts}`}>
      <div className="band">
        <Bar />
        <div className="w h-hero">
          <span className="mono">AI Build Portfolio · Top 5 Builds</span>
          <h1>Five builds, each with working links and evidence.</h1>
          <p className="dek">Every link below opens without a login. Test results were run on {checkedOn}.</p>
          <div className="btns"><Link className="cta" href="/#work">All thirteen cases</Link></div>
        </div>
      </div>

      <div className="w">
        {top5.map((b, i) => (
          <section key={b.slug} className={i === 0 ? "first" : undefined} id={b.slug}>
            <span className="mono label">Build {i + 1} of 5</span>
            <h2 className="t">{b.name}</h2>
            <p style={{ maxWidth: "62ch" }}>{b.line}</p>
            <div className="btns" style={{ margin: "18px 0 26px" }}>
              <a className="cta" href={b.live} target="_blank" rel="noopener noreferrer">Live app ↗</a>
              <a className="ghost" style={{ color: "var(--ink)", borderColor: "var(--line)" }} href={b.repo} target="_blank" rel="noopener noreferrer">GitHub repository ↗</a>
              {cases.some((c) => c.slug === b.slug) && <Link className="ghost" style={{ color: "var(--ink)", borderColor: "var(--line)" }} href={`/work/${b.slug}`}>Case study</Link>}
            </div>
            <ul className="proof" style={{ marginBottom: 28 }}>
              {b.results.map((r) => <li key={r.t}><b>{r.t}</b>{r.d}</li>)}
            </ul>
            {b.map ? (
              <figure className="map">
                <a href={b.map.src} target="_blank" rel="noopener noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.map.src} alt={b.map.alt} loading="lazy" />
                </a>
                <figcaption className="mono">Component map · select to open full size</figcaption>
              </figure>
            ) : (
              <figure className="map pipe">
                <ol className="flow">{basilPipeline.map((s) => <li key={s}><b>{s}</b></li>)}</ol>
                <p className="mono" style={{ marginTop: 16 }}>Reply reading, in order of fallback: {basilParser.join(" → ")}</p>
                <figcaption className="mono">Architecture, from the repository README</figcaption>
              </figure>
            )}
          </section>
        ))}
      </div>
      <Foot count={cases.length} />
    </div>
  );
}
