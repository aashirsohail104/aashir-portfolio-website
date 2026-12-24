import { profile } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "./ContactForm";

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 10v7M8 7.2v.1M12 17v-4a2.5 2.5 0 015 0v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Get in Touch"
            title="Contact."
            id="contact-title"
            align="center"
          />
        </Reveal>

        <div className="contact-rows">
          <Reveal>
            <a className="contact-row" href={`mailto:${profile.email}`}>
              <span className="contact-icon">
                <MailIcon />
              </span>
              <span className="contact-row-body">
                <span className="contact-label">Email</span>
                <span className="contact-value">{profile.email}</span>
              </span>
              <span className="contact-action">Send email →</span>
            </a>
          </Reveal>

          <Reveal delay={70}>
            <a
              className="contact-row"
              href="https://www.linkedin.com/in/aashirsiddiqui"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-icon">
                <LinkedinIcon />
              </span>
              <span className="contact-row-body">
                <span className="contact-label">LinkedIn</span>
                <span className="contact-value">/in/aashirsiddiqui</span>
              </span>
              <span className="contact-action" style={{ color: "#cfcfd6" }}>
                Connect →
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={110}>
          <div className="contact-panel">
            <div className="contact-inline">
              <span className="contact-icon" style={{ width: 40, height: 40 }}>
                <MailIcon />
              </span>
              <span className="contact-row-body">
                <span className="contact-label">Direct inquiries</span>
                <span className="contact-value">{profile.email}</span>
              </span>
              <span className="contact-status">Open to new projects</span>
            </div>

            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
