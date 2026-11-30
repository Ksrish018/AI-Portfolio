import Link from "next/link";
import type { Case, Metric, TagKind } from "@/lib/case-types";
import { contact } from "@/lib/projects";

const TAG_LABEL: Record<TagKind, string> = { baseline: "Case baseline", derived: "Derived", verified: "Verified", target: "Design target" };

export function Tag({ kind }: { kind: TagKind }) {
  return <span className={`tag t-${kind}`}>{TAG_LABEL[kind]}</span>;
}

export function Legend() {
  return (
    <div className="legend">
      <span><Tag kind="baseline" /> stated in the client brief</span>
      <span><Tag kind="derived" /> arithmetic on a baseline</span>
      <span><Tag kind="verified" /> tested or checked live</span>
      <span><Tag kind="target" /> set by the design</span>
    </div>
  );
}

export function Big({ m }: { m: Metric }) {
  return <span className="big">{m.value}{m.unit && <> <small>{m.unit}</small></>}</span>;
}

export function Sheet({ s }: { s: Case["sample"] }) {
  return (
    <div>
      <div className="sheet" role="img" aria-label={s.caption}>
        <div className="h"><span>{s.title}</span>{s.right && <span>{s.right}</span>}</div>
        {s.rows.map((r, i) => (
          <div className="r" key={i}>
            <span>{r.a}</span>
            {r.pill ? <span className={`pill p-${r.kind ?? "no"}`}>{r.pill}</span> : <span />}
            <span>{r.b}</span>
          </div>
        ))}
        {s.foot && <div className="t">{s.foot}</div>}
      </div>
      <span className="cap">{s.caption}</span>
    </div>
  );
}

export function Bar({ light = true }: { light?: boolean }) {
  return (
    <div className="w bar">
      <Link href="/" className="brand">Srish Kulkarni</Link>
      <nav aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </div>
  );
}

export function Foot({ count }: { count: number }) {
  return (
    <footer id="contact" className="band foot">
      <div className="w">
        <span className="mono">Contact</span>
        <h2>Let&apos;s talk.</h2>
        <p className="l">Hiring for a product, AI or deployment role, or have a problem like these? I&apos;d like to hear about it.</p>
        <div className="btns">
          {contact.email && <a className="cta" href={`mailto:${contact.email}`}>Email me</a>}
          {contact.linkedin && <a className="ghost" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
          <a className="ghost" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        {contact.email && <p className="mono" style={{ marginTop: 18 }}>{contact.email}</p>}
        <div className="base"><span>© 2026 Srish Kulkarni</span><span>{count} products, all live</span></div>
      </div>
    </footer>
  );
}
