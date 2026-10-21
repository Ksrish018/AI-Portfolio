import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap" style={{ minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 24 }}>
      <p className="caps gold" style={{ fontSize: 11, margin: 0 }}>Not in the collection</p>
      <h1 className="didone" style={{ margin: 0, fontSize: "clamp(48px, 8vw, 104px)", lineHeight: 1 }}>This page <em>isn&apos;t here.</em></h1>
      <Link className="btn btn-noir" href="/">Back to the collection</Link>
    </main>
  );
}
