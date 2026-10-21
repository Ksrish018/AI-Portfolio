import { contact } from "@/lib/projects";
import { Wallpaper } from "./Engraving";

export function Footer() {
  return (
    <footer id="contact" className="site-footer on-dark">
      <div className="footer-wall" aria-hidden="true">
        <Wallpaper layers={["l2", "l3"]} />
      </div>
      <div className="wrap footer-inner">
        <p className="caps reveal" style={{ margin: "0 0 30px", fontSize: 11, color: "var(--or-dark)" }}>Contact</p>
        <h2 className="didone reveal" style={{ margin: "0 auto", fontSize: "clamp(56px, 8vw, 128px)", lineHeight: 0.95, maxWidth: 1000 }}>
          Write <em>to me.</em>
        </h2>
        <p className="reveal" style={{ margin: "30px auto 0", maxWidth: 520, fontSize: 18, lineHeight: 1.7, color: "#cdc5b6" }}>
          For a project, a role, or a closer look at any piece in the collection.
        </p>
        <div className="reveal actions center" style={{ marginTop: 50 }}>
          {contact.email && <a className="btn btn-creme" href={`mailto:${contact.email}`}>{contact.email}</a>}
          {contact.linkedin && <a className="btn btn-ghost-dark" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
          <a className="btn btn-ghost-dark" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <div className="mono footer-base">
          <span>© 2026 SRISH KULKARNI</span>
          <span>NINE PIECES · AUTUMN 2026</span>
        </div>
      </div>
    </footer>
  );
}
