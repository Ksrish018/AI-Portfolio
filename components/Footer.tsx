import { contact } from "@/lib/projects";

export function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="wrap footer-inner">
        <p className="label reveal">Contact</p>
        <h2 className="serif reveal">Let&apos;s Talk</h2>
        <p className="lede reveal">Whether it&apos;s a project, a role, or an idea from the collection, I&apos;d love to hear from you.</p>
        <div className="actions reveal">
          {contact.email && <a className="btn btn-light" href={`mailto:${contact.email}`}>Email Me</a>}
          {contact.linkedin && <a className="btn btn-ghost-light" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
          <a className="btn btn-ghost-light" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        {contact.email && <p className="mono" style={{ margin: "22px 0 0", fontSize: 15, color: "#d6d2c9" }}>{contact.email}</p>}
        <div className="footer-base">
          <span>© 2026 Srish Kulkarni</span>
          <span>13 products, all live</span>
        </div>
      </div>
    </footer>
  );
}
