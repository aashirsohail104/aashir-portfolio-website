import { navigation } from "@/content/navigation";
import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="wordmark" href="#top" aria-label="Aashir Siddiqui — back to top">
              <b>A</b>ASHIR.
            </a>
            <p>Agentic AI &amp; Full Stack Developer</p>
          </div>

          <ul className="footer-socials" aria-label="Social links">
            {profile.socials
              .filter((social) => social.label !== "Email")
              .map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
          </ul>

          <div className="footer-right">
            <ul className="footer-nav" aria-label="Footer navigation">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
            <p className="footer-copy">
              © {new Date().getFullYear()} Aashir Siddiqui. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
