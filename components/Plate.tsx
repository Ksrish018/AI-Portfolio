import { highlights } from "@/lib/highlights";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { pieceNo } from "@/lib/projects";
import { Engraving } from "./Engraving";
import { RequestButton } from "./RequestButton";

export function StatusPill({ live }: { live: boolean }) {
  return (
    <span className={`pill ${live ? "live" : "rest"}`}>
      <span className="dot" />
      {live ? "LIVE" : "RESTING"}
    </span>
  );
}

/** A number that counts up as it scrolls into view. Plain integers only; anything else is shown as is. */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  if (!/^\d+$/.test(value)) return <span className={className}>{value}</span>;
  return (
    <span className={className}>
      <span className="count" aria-hidden="true" style={{ ["--to" as string]: Number(value) }} />
      <span className="sr-only">{value}</span>
    </span>
  );
}

/** One project in the stacked collection. */
export function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <article id={`piece-${p.slug}`} className="card" style={{ ["--i" as string]: index }}>
      <p className="serif folio">{pieceNo(p.slug)}</p>
      <div>
        <div className="meta">
          <p className="label">{p.label}</p>
          <StatusPill live={p.live} />
        </div>
        <h3 className="serif">{p.name}</h3>
        <p className="serif kicker">{p.kicker}</p>
        <p className="what">{p.what}</p>
        {highlights[p.slug] && (
          <ul className="hl hl-card">
            {highlights[p.slug].map((h) => {
              const [tag, text] = h.split("|");
              return <li key={h}><span className="label">{tag}</span><span>{text}</span></li>;
            })}
          </ul>
        )}
        <div className="outcome">
          <p className="label accent">Built to achieve</p>
          <p>{p.outcome}</p>
        </div>
        <div className="actions">
          {p.live ? (
            <a className="btn btn-dark" href={p.url} target="_blank" rel="noopener noreferrer">
              {p.cta === "Visit" ? `Visit ${p.name}` : p.cta} ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <RequestButton slug={p.slug} />
          )}
          <Link className="btn btn-outline" href={`/work/${p.slug}`}>Read the case study</Link>
        </div>
        {p.note && (
          <p className="note">
            {p.note}
            {p.access && <> <Link href={`/access?app=${p.slug}`} style={{ color: "var(--ink)", textDecoration: "underline", textUnderlineOffset: 3 }}>Request full access</Link></>}
          </p>
        )}
      </div>
      <div className="card-side">
        <Engraving motif={p.motif} />
        <div className="facts2">
          <div><p className="label">Made for</p><p className="v">{p.context}</p></div>
          <div><p className="label">Made with</p><p className="v">{p.stack}</p></div>
        </div>
      </div>
    </article>
  );
}
