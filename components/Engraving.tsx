import { engraving, wallpaper, type Motif } from "@/lib/engrave";

/** A project's engraving. `draw` plots it line by line as it scrolls into view. */
export function Engraving({ motif, turns = false, draw = true, className = "" }: { motif: Motif; turns?: boolean; draw?: boolean; className?: string }) {
  return (
    <svg className={`emblem ${turns ? "turns" : ""} ${draw ? "draw" : ""} ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      <path pathLength={1} d={engraving(motif)} />
    </svg>
  );
}

/** The banknote rosette used behind the hero and footer. */
export function Wallpaper({ plotted = false, layers = ["l1", "l2", "l3", "l4"] }: { plotted?: boolean; layers?: Array<keyof typeof wallpaper> }) {
  return (
    <svg className={`wall ${plotted ? "plotted" : ""}`} viewBox="0 0 1000 1000" width="100%" height="100%" aria-hidden="true">
      {layers.map((l) => (
        <g key={l} className={l}>
          <path className={l === "l2" || l === "l4" ? "soft" : undefined} pathLength={1} d={wallpaper[l]} />
        </g>
      ))}
    </svg>
  );
}
