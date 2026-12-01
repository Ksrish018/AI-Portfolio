"use client";

import Link from "next/link";
import { useState } from "react";

type Props = {
  no: string;
  name: string;
  sector: string;
  line: string;
  bullets: [string, string][];
  slug: string;
  url: string;
  cta: string;
  map?: { src: string; drawn: boolean };
};

/** Project card. On desktop it turns over on hover to show the components map; on touch devices a tap on the button does it. */
export function FlipCard({ no, name, sector, line, bullets, slug, url, cta, map }: Props) {
  const [flipped, setFlipped] = useState(false);
  const canHover = () => typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

  return (
    <article
      className={`flip${flipped ? " is-flipped" : ""}`}
      onMouseEnter={() => { if (map && canHover()) setFlipped(true); }}
      onMouseLeave={() => { if (canHover()) setFlipped(false); }}
    >
      <div className="flip-in">
        <div className="face front" inert={flipped}>
          <span className="mono">{no} · {sector}</span>
          <h3><Link href={`/work/${slug}`}>{name}</Link></h3>
          <p className="one">{line}</p>
          <ul className="pts">
            {bullets.map(([lead, rest]) => <li key={lead}><b>{lead}</b> {rest}</li>)}
          </ul>
          <div className="links">
            <Link href={`/work/${slug}`}>Read the case →</Link>
            <a href={url} target="_blank" rel="noopener noreferrer">{cta} ↗<span className="sr-only"> (opens in a new tab)</span></a>
            {map && <button type="button" className="flipbtn" onClick={() => setFlipped(true)} aria-label={`Show the components map for ${name}`}>Components map ⟲</button>}
          </div>
        </div>

        {map && (
          <div className="face back" inert={!flipped}>
            <div className="backhead">
              <span className="mono">Components map · {name}</span>
              <button type="button" className="flipbtn" onClick={() => setFlipped(false)}>Back ⟲</button>
            </div>
            <a className="mapframe" href={map.src} target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={map.src} alt={`Components map of ${name}`} loading="lazy" />
            </a>
            <div className="backfoot">
              <span className="mono">{map.drawn ? "Drawn from how the build works" : "Original course diagram"} · tap the map to enlarge</span>
              <Link href={`/work/${slug}`}>Read the case →</Link>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
