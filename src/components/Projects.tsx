import { Slashes } from "@/components/Slashes";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { useAppearance } from "@/hooks/use-theme";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/constants/projects.constants";
import type { Project } from "@/types/projects.types";

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  // One accent card for visual rhythm; the rest are glass.
  const accent = index === 2;
  const clickable = Boolean(project.link);

  const content = (
    <>
      {accent && <div className="absolute inset-0 noise-overlay" />}
      <div className="relative">
        <div
          className="mono-label mb-3"
          style={accent ? { color: "rgb(var(--c-on-accent) / 0.6)" } : undefined}
        >
          <span className="code-mark">0{index + 1} / </span>{project.category}
        </div>
        <h3 className={`text-2xl lg:text-3xl tracking-tight mb-3 ${accent ? "font-medium" : "font-light"}`}>
          {project.title}
        </h3>
        <p className={accent ? "text-on-accent/75" : "text-white/60"}>{project.description}</p>
      </div>

      <div className="relative flex items-end justify-between gap-4 mt-8">
        <ul className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className={`px-3 py-1 rounded-full text-xs font-mono ${
                accent
                  ? "bg-on-accent/10 text-on-accent/80"
                  : "bg-white/5 border border-white/10 text-white/70"
              }`}
            >
              {t}
            </li>
          ))}
        </ul>
        {clickable && (
          <ArrowUpRight
            aria-hidden
            className={`w-5 h-5 shrink-0 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 ${
              accent ? "" : "text-white/40 group-hover:text-lime"
            }`}
          />
        )}
      </div>
    </>
  );

  const className = `${
    accent
      ? "rounded-card bg-lime text-on-accent relative overflow-hidden"
      : "glass-card-lg relative"
  } p-8 flex flex-col justify-between group`;

  const motionProps = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5, delay: index * 0.1 },
  };

  return clickable ? (
    <motion.a
      {...motionProps}
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {content}
    </motion.a>
  ) : (
    <motion.article {...motionProps} className={className}>
      {content}
    </motion.article>
  );
};

export const Projects = () => {
  const { theme } = useAppearance();

  return (
    <div className="px-4 sm:px-8 py-24 lg:py-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mb-16"
      >
        <div className="status-tag mb-6">
          <span className="status-dot" /> <Slashes /> Featured Work
        </div>
        <h2 className="text-5xl lg:text-7xl font-light tracking-[-0.05em] leading-[0.95]">
          Built for hospitals, payments{" "}
          <span className="italic text-lime-gradient">and shops</span>.
        </h2>
      </motion.div>

      {theme === "beacon" ? (
        <ProjectShowcase />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
};
