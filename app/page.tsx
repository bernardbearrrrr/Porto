import { hero, nav } from "@/app/data";
import { Navbar } from "@/app/components/ui/Navbar";
import { Hero } from "@/app/components/sections/Hero";
import { About } from "@/app/components/sections/About";
import { Skills } from "@/app/components/sections/Skills";
import { Projects } from "@/app/components/sections/Projects";
import { Experience } from "@/app/components/sections/Experience";
import { Achievements } from "@/app/components/sections/Achievements";
import { Contact } from "@/app/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-bg text-offwhite">
      <Navbar items={nav} cvHref={hero.secondaryCta.href} />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>
    </div>
  );
}
