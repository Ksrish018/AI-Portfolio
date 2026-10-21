import type { Project } from "@/lib/projects";
import { pieceNo, projects } from "@/lib/projects";
import { Engraving } from "./Engraving";

export function StatusTag({ live }: { live: boolean }) {
  return (
    <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 11, color: live ? "var(--vert)" : "var(--or)" }}>
      <span className={`dot ${live ? "live" : "resting"}`} />
      {live ? "LIVE" : "RESTING"}
    </span>
  );
}

/** The engraved plate that sits beside each piece. */
export function Plate({ p }: { p: Project }) {
  return (
    <div className="plate">
      <span className="crop tl" /><span className="crop tr" /><span className="crop bl" /><span className="crop br" />
      <div className="plate-top">
        <span className="mono muted">N° {pieceNo(p.slug)} / {String(projects.length).padStart(2, "0")}</span>
        <StatusTag live={p.live} />
      </div>
      <Engraving motif={p.motif} turns={p.turns} />
      <p className="didone motto">{p.motto}</p>
      <div className="plate-meta">
        <div><p className="caps k">Made for</p><p className="v">{p.context}</p></div>
        <div><p className="caps k">Made with</p><p className="v">{p.stack}</p></div>
      </div>
    </div>
  );
}
