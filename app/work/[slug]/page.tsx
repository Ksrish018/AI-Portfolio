import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bar, Foot, Legend, Sheet, Tag } from "@/components/v2/Bits";
import { caseNo, cases, getCase } from "@/lib/cases";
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
            {c.problem.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div>
            <span className="mono label">Who it serves</span>
            {c.serves.map((p) => <p key={p}>{p}</p>)}
          </div>
        </section>

        <section>
          <span className="mono label">How it works</span>
          <h2 className="t">{c.flowTitle}</h2>
          <ol className="flow">
            {c.flow.map((f) => <li key={f.t}><b>{f.t}</b>{f.d}</li>)}
          </ol>
        </section>

        <section>
          <span className="mono label">Key decisions</span>
          <h2 className="t">What I chose, and what I left out</h2>
          <div className="table">
            <table>
              <thead><tr><th>Decision</th><th>Why</th><th>Trade-off</th></tr></thead>
              <tbody>
                {c.decisions.map((d) => <tr key={d.d}><td>{d.d}</td><td>{d.why}</td><td>{d.trade}</td></tr>)}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <span className="mono label">Proof it holds up</span>
          <ul className="proof">
            {c.proof.map((p) => <li key={p.t}><b>{p.t}</b>{p.d}</li>)}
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
