import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bar, Foot, Legend, Sheet, Tag } from "@/components/v2/Bits";
import { caseNo, cases, getCase } from "@/lib/cases";
import { maps } from "@/lib/maps";
import { v2fonts } from "@/lib/v2fonts";
import "../../v2.css";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCase((await params).slug);
  return c ? { title: c.name, description: c.line } : {};
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCase((await params).slug);
  if (!c) notFound();
  const i = cases.findIndex((x) => x.slug === c.slug);
  const prev = cases[i - 1], next = cases[i + 1];

  return (
    <div className={`v2 ${v2fonts}`}>
      <div className="band">
        <Bar />
        <div className="w hero">
          <div>
            <span className="mono">Case {caseNo(c.slug)} · {c.sector} · {c.kind}</span>
            <h1>{c.name}</h1>
            <p className="dek">{c.line}</p>
            <div className="btns">
              <a className="cta" href={c.url} target="_blank" rel="noopener noreferrer">{c.cta} ↗<span className="sr-only"> (opens in a new tab)</span></a>
              {c.access && <Link className="ghost" href={`/access?app=${c.slug}`}>Request full access</Link>}
            </div>
            <div className="facts">
              <div><span className="mono">Client</span><b>{c.client}</b></div>
              <div><span className="mono">My role</span><b>{c.role}</b></div>
              <div><span className="mono">Status</span><b>{c.status}</b></div>
            </div>
            {c.note && <p className="note">{c.note}</p>}
          </div>
          <Sheet s={c.sample} />
        </div>
      </div>

      <div className="w">
        <section className="first">
          <span className="mono label">Impact</span>
          <h2 className="t">{c.impactTitle}</h2>
          <Legend />
          <div className="metrics">
            {c.metrics.map((m) => (
              <div className={`metric${m.hl ? " hl" : ""}`} key={m.value + m.text}>
                <Tag kind={m.tag} />
                <strong>{m.value}{m.unit && <> <small>{m.unit}</small></>}</strong>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="two">
          <div>
            <span className="mono label">Problem</span>
            <ul className="bl">{c.problem.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <div>
            <span className="mono label">Who it serves</span>
            <ul className="bl">{c.serves.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </section>

        <section>
          <span className="mono label">How it works</span>
          <h2 className="t">{c.flowTitle}</h2>
          <ol className="flow">
            {c.flow.map((f) => <li key={f.t}><b>{f.t}</b>{f.d}</li>)}
          </ol>
        </section>

        {maps[c.slug] && (
          <section>
            <span className="mono label">Components map</span>
            <h2 className="t">How the pieces fit together.</h2>
            <figure className="map">
              <a href={maps[c.slug].src} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={maps[c.slug].src} alt={`Components map of ${c.name}`} />
              </a>
              <figcaption className="mono">{maps[c.slug].drawn ? "Drawn from how the build works" : "Original course diagram"} · select to open full size</figcaption>
            </figure>
          </section>
        )}

        <section>
          <span className="mono label">Key decisions</span>
          <h2 className="t">What I chose, and what I left out</h2>
          <div className="decs">
            {c.decisions.map((d) => (
              <div className="dec" key={d.d}>
                <h3>{d.d}</h3>
                <p>{d.why}</p>
                <p className="tr"><b>Trade-off</b>{d.trade}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <span className="mono label">Proof it holds up</span>
          <ul className="proof">
            {c.proof.map((p) => <li key={p.t}><b>{p.t}.</b> {p.d}</li>)}
          </ul>
          <div className="stack">{c.stack.map((s) => <span key={s}>{s}</span>)}</div>
        </section>

        <div className="pager">
          {prev ? <Link href={`/work/${prev.slug}`}>← {prev.name}</Link> : <span />}
          {next ? <Link href={`/work/${next.slug}`}>{next.name} →</Link> : <Link href="/#work">All work →</Link>}
        </div>
      </div>
      <Foot count={cases.length} />
    </div>
  );
}
