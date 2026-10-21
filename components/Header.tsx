import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <nav aria-label="Main" className="wrap site-nav">
        <Link href="/" className="brand" aria-label="Srish Kulkarni, home">
          <span className="serif name">Srish Kulkarni</span>
          <span className="mono sub">Portfolio · 2026</span>
        </Link>
        <div className="nav-links">
          <Link href="/#work">Work</Link>
          <Link href="/#method">Method</Link>
          <Link href="/#on-request">On request</Link>
          <Link href="/#contact" className="contact-sm">Contact</Link>
          <Link href="/#contact" className="btn btn-dark">Write to me</Link>
        </div>
      </nav>
    </header>
  );
}
