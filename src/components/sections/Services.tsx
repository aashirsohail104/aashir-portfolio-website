import { services } from "@/content/services";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="What I Do"
            title="Services."
            id="services-title"
            align="center"
          />
        </Reveal>

        <div className="service-stack">
          {services.map((service, index) => (
            <Reveal as="article" className="service-row" key={service.index} delay={index * 45}>
              <a className="service-link" href="#contact">
                <span className="service-index">{service.index}</span>
                <div className="service-main">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <span className="service-scope">
                  <span>Scope</span>
                  <b>{service.scope}</b>
                </span>
                <span className="service-arrow" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16">
                    <path
                      d="M3 13L13 3M5 3h8v8"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      fill="none"
                    />
                  </svg>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="section-note">
            Scope and timeline are agreed per project. No fixed packages, no invented pricing.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
