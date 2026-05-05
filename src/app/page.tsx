import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { SiteShell } from "@/components/SiteShell";
import { TechStack } from "@/components/TechStack";

export default function Home() {
  return (
    <SiteShell>
      <main className="relative z-10 min-h-0 w-full min-w-0 overflow-x-hidden">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <TechStack />
        <Achievements />
        <Contact />
        <Footer />
      </main>
    </SiteShell>
  );
}
