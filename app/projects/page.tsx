import { hero, navSite, projects } from "@/app/data";
import { Navbar } from "@/app/components/ui/Navbar";
import { Container } from "@/app/components/ui/Container";
import { ProjectCard } from "@/app/components/ui/ProjectCard";
import { Stagger, StaggerItem } from "@/app/components/motion/Motion";

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-offwhite">
      <Navbar items={navSite} cvHref={hero.secondaryCta.href} />
      <main className="flex-1 pt-28 sm:pt-32">
        <Container>
          <div className="mb-10">
            <div className="font-mono text-xs tracking-widest text-accent/90">
              PROJECTS
            </div>
            <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              All Projects
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-offwhite/70">
              A complete collection of case studies — from business problem to
              technical execution.
            </p>
          </div>

          <Stagger className="grid gap-4 md:grid-cols-2">
            {projects.map((p) => (
              <StaggerItem key={p.slug}>
                <ProjectCard project={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </main>
    </div>
  );
}

