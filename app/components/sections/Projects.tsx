import { projects } from "@/app/data";
import { Stagger, StaggerItem } from "@/app/components/motion/Motion";
import { ProjectCard } from "@/app/components/ui/ProjectCard";
import { Section } from "@/app/components/ui/Section";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="PROJECTS"
      title="Case studies that connect features to impact"
    >
      <div className="mb-8 max-w-2xl text-sm leading-7 text-offwhite/70">
        Each project is presented as a problem‑to‑solution narrative — showing
        not only what I built, but why it mattered for users and business
        outcomes.
      </div>

      <Stagger className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <StaggerItem key={p.slug}>
            <ProjectCard project={p} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

