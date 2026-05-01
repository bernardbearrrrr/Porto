import { projects } from "@/app/data";
import { ProjectDetailClient } from "./ProjectDetailClient";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

function toTitle(slug: string) {
  const safe = slug?.length ? slug : "project";
  return safe
    .split("-")
    .map((s) => (s.length ? s[0]!.toUpperCase() + s.slice(1) : s))
    .join(" ");
}

function getProjectOrDummy(slug: string) {
  const found = projects.find((p) => p.slug === slug);
  if (found) return found;

  const pretty = toTitle(slug);
  return {
    slug,
    title: pretty,
    subtitle: "Case study (draft) — details will be refined with your final write-up",
    description:
      "A product-focused build that connects a real-world business workflow to a scalable technical implementation.",
    problemStatement:
      "Users struggled with a fragmented and manual workflow that caused delays, inconsistent data, and low visibility. The core challenge was aligning user experience, data integrity, and operational clarity into a single system.",
    solutionApproach:
      "The strategy was to reduce steps, eliminate duplication, and make the system observable. We designed a clean domain model, defined clear ownership per module, and implemented predictable flows with guardrails (validation, roles, and error handling).",
    tech: ["Laravel", "MySQL", "JavaScript"],
    sourceUrl: "https://github.com/BearBranddddd",
    liveUrl: undefined,
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug?: string };
}) {
  const slug = typeof params.slug === "string" ? params.slug : "project";
  const project = getProjectOrDummy(slug);

  return <ProjectDetailClient project={project} />;
}

