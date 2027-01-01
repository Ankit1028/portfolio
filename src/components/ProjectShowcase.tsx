import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/constants/projects.constants";
import type { Project } from "@/types/projects.types";

const Tech = ({ project }: { project: Project }) => (
  <p className="project-tech">{project.tech.join(", ")}</p>
);

const Extras = ({ project }: { project: Project }) => (
  <>
    {project.image && <img src={project.image.src} alt={project.image.alt} loading="lazy" className="project-image" />}
    {project.link && (
      <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
        {project.linkLabel ?? "Open project"}
        <span className="sr-only">: {project.title} (opens in a new tab)</span>
        <ArrowUpRight className="w-4 h-4" aria-hidden />
      </a>
    )}
  </>
);

/** Projects, as the Beacon theme shows them: the first one large, the rest as a list. */
export const ProjectShowcase = () => {
  const [lead, ...others] = PROJECTS;
  return (
    <div className="project-showcase">
      <article className="project-lead">
        <h3>{lead.title}</h3>
        <p className="project-text">{lead.description}</p>
        <Extras project={lead} />
        {lead.parts && (
          <ul aria-label="What it covers" className="project-parts">
            {lead.parts.map((part) => (
              <li key={part}>{part}</li>
            ))}
          </ul>
        )}
        <Tech project={lead} />
      </article>

      {others.map((project) => (
        <article key={project.title} className="project-row">
          <h3>{project.title}</h3>
          <div>
            <p className="project-text">{project.description}</p>
            <Tech project={project} />
            <Extras project={project} />
          </div>
        </article>
      ))}
    </div>
  );
};
