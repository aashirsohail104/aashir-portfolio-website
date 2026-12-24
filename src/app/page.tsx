import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { Proof } from "@/components/sections/Proof";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { IntroSequence } from "@/components/intro/IntroSequence";
import { ParticleField } from "@/components/scene/ParticleField";
import { SparkCursor } from "@/components/scene/SparkCursor";
import { ClickRipple } from "@/components/scene/ClickRipple";

export default function Home() {
  return (
    <>
      <IntroSequence />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="atmosphere" aria-hidden="true" />
      <div className="ambient" aria-hidden="true">
        <i className="o1" />
        <i className="o3" />
      </div>
      <ParticleField />
      <SparkCursor />
      <ClickRipple />
      <SiteHeader />
      <div className="page">
        <main id="main">
          <Hero />
          <Proof />
          <Projects />
          <About />
          <Services />
          <Skills />
          <Contact />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
