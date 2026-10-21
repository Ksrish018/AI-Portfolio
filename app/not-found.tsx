import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap" style={{ minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 20 }}>
      <p className="label accent">404</p>
      <h1 className="serif" style={{ margin: 0, fontSize: "clamp(44px, 7vw, 84px)", lineHeight: 1.05, fontWeight: 600 }}>This page isn&apos;t here.</h1>
      <Link className="btn btn-navy" href="/">Back to the portfolio</Link>
    </main>
  );
}
