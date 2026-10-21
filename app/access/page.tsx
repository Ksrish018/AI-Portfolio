import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AccessForm } from "@/components/AccessForm";
import { ACCESS_APPS, isAccessApp } from "@/lib/access";

export const metadata: Metadata = { title: "Request full access" };

export default async function AccessPage({ searchParams }: { searchParams: Promise<{ app?: string }> }) {
  const { app } = await searchParams;
  const known = isAccessApp(app) ? app : null;
  return (
    <>
      <Header />
      <main className="wrap section">
        <div className="split">
          <div>
            <p className="label accent">Request full access</p>
            {known ? (
              <>
                <h1 className="serif h2">{ACCESS_APPS[known].name}</h1>
                <p style={{ margin: "20px 0 0", fontSize: 19, lineHeight: 1.7, color: "var(--body)", maxWidth: 540 }}>
                  The public version is a read-only demo. Full access lets you run it, edit, and try every action. Leave your details and I&apos;ll send you a personal link.
                </p>
                <p style={{ margin: "18px 0 0" }}>
                  <a href={ACCESS_APPS[known].base} target="_blank" rel="noopener noreferrer">Explore the demo first ↗</a>
                </p>
              </>
            ) : (
              <>
                <h1 className="serif h2">Which project?</h1>
                <ul style={{ margin: "20px 0 0", paddingLeft: 20, fontSize: 19 }}>
                  {Object.entries(ACCESS_APPS).map(([slug, a]) => (
                    <li key={slug}><Link href={`/access?app=${slug}`}>{a.name}</Link></li>
                  ))}
                </ul>
              </>
            )}
          </div>
          {known && <AccessForm app={known} appName={ACCESS_APPS[known].name} />}
        </div>
      </main>
      <Footer />
    </>
  );
}
