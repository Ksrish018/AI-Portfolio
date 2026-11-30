import Link from "next/link";
import { Bar, Big, Foot, Legend, Tag } from "@/components/v2/Bits";
import { caseNo, cases } from "@/lib/cases";
import { v2fonts } from "@/lib/v2fonts";
import "./v2.css";

export default function Home() {
  return (
    <div className={`v2 ${v2fonts}`}>
      <div className="band">
        <Bar />
        <div className="w h-hero">
          <span className="mono">Portfolio 2026 · AI products</span>
          <h1>I turn messy operations into AI products people can trust.</h1>
          <p className="dek">{cases.length} live products across venture, sales, supply, events and content. Each one keeps a person in charge of the final call.</p>
          <div className="btns"><a className="cta" href="#work">See the work</a></div>
          <div className="nums">
            <div><b>{cases.length}</b><span>products, all live</span></div>
            <div><b>635+</b><span>automated tests across 7 builds</span></div>
            <div><b>860 → 233</b><span>articles read to startups profiled, Funding Radar</span></div>
            <div><b>39 / 39</b><span>labelled calls routed correctly, Aangan</span></div>
          </div>
        </div>
      </div>

      <div className="w">
        <section id="work" className="first">
          <span className="mono label">Selected work</span>
          <h2 className="t">Outcomes first. Every number says where it came from.</h2>
          <Legend />
          <div className="grid">
            {cases.map((c) => (
              <article className="card" key={c.slug}>
                <span className="mono">{caseNo(c.slug)} · {c.sector}</span>
                <h3><Link href={`/work/${c.slug}`}>{c.name}</Link></h3>
                <Big m={c.lead} />
                <Tag kind={c.lead.tag} />
                <p>{c.cardLine}</p>
                <div className="links">
                  <Link href={`/work/${c.slug}`}>Read the case →</Link>
                  <a href={c.url} target="_blank" rel="noopener noreferrer">{c.cta} ↗<span className="sr-only"> (opens in a new tab)</span></a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
      <Foot count={cases.length} />
    </div>
  );
}
