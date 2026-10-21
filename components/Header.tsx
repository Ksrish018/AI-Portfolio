import Link from "next/link";
import { liveCount, restingCount } from "@/lib/projects";

export function Header() {
  return (
    <header className="site-header">
      <nav aria-label="Main" className="wrap site-nav">
        <div className="nav-side">
          <Link className="navlink" href="/#collection">Collection</Link>
          <Link className="navlink" href="/#method">Method</Link>
        </div>
        <Link href="/" className="wordmark" aria-label="Srish Kulkarni, home">
          <span className="didone name">SRISH KULKARNI</span>
          <span className="caps sub">Atelier · Software</span>
        </Link>
        <div className="nav-side right">
          <Link className="navlink" href="/#on-request">On request</Link>
          <Link className="navlink" href="/#contact">Contact</Link>
          <span className="mono status">
            <span className="dot live" />
            {liveCount} live · {restingCount} resting
          </span>
        </div>
      </nav>
    </header>
  );
}
