import { Bar, Foot } from "@/components/v2/Bits";
import { FlipCard } from "@/components/v2/FlipCard";
import { bullets } from "@/lib/bullets";
import { caseNo, cases } from "@/lib/cases";
import { maps } from "@/lib/maps";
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
          <h2 className="t">What each build changed, in a few lines.</h2>
          <p className="lede">Hover over a card, or tap its components map button, to turn it over and see how the build is put together.</p>
          <div className="grid">
            {cases.map((c) => (
              <FlipCard
                key={c.slug}
                slug={c.slug}
                no={caseNo(c.slug)}
                name={c.name}
                sector={c.sector}
                line={c.line}
                bullets={bullets[c.slug] ?? []}
                url={c.url}
                cta={c.cta}
                map={maps[c.slug]}
              />
            ))}
          </div>
        </section>
      </div>
      <Foot count={cases.length} />
    </div>
  );
}
