import { engraving, type Motif } from "@/lib/engrave";

/** A project's engraving. With `draw`, it plots line by line as it scrolls into view. */
export function Engraving({ motif, draw = true }: { motif: Motif; draw?: boolean }) {
  return (
    <svg className={`engraving ${draw ? "draw" : ""}`} viewBox="0 0 200 200" aria-hidden="true">
      <path pathLength={1} d={engraving(motif)} />
    </svg>
  );
}
