import { Slashes } from "@/components/Slashes";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { motion } from "framer-motion";
import { EDUCATION } from "@/constants/experience.constants";

export const Experience = () => {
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
          <span className="status-dot" /> <Slashes /> Experience
        </div>
        <h2 className="text-5xl lg:text-7xl font-light tracking-[-0.05em] leading-[0.95]">
          Where I've{" "}
          <span className="italic text-lime-gradient">shipped</span>.
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-8">
        <ExperienceTimeline />

        {/* Education — accent card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 rounded-card bg-lime text-on-accent p-8 relative overflow-hidden h-fit lg:sticky lg:top-24"
        >
          <div className="absolute inset-0 noise-overlay" />
          <div className="relative">
            <div className="mono-label mb-3" style={{ color: "rgb(var(--c-on-accent) / 0.6)" }}>
              <Slashes /> Education
            </div>
            <h3 className="text-2xl font-medium tracking-tight mb-2">
              {EDUCATION.degree}
            </h3>
            <div className="text-sm mb-6 opacity-80">{EDUCATION.institution}</div>

            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 rounded-full bg-on-accent/10 text-xs font-mono">
                {EDUCATION.period}
              </span>
              <span className="px-3 py-1 rounded-full bg-on-accent/10 text-xs font-mono">
                {EDUCATION.location}
              </span>
              <span className="px-3 py-1 rounded-full bg-on-accent text-lime text-xs font-mono">
                CGPA {EDUCATION.cgpa}
              </span>
            </div>

            <div>
              <div className="mono-label mb-2" style={{ color: "rgb(var(--c-on-accent) / 0.6)" }}>
                <Slashes /> Coursework
              </div>
              <div className="flex flex-wrap gap-1.5">
                {EDUCATION.courses.map((c) => (
                  <span
                    key={c}
                    className="px-2.5 py-1 rounded-full bg-on-accent/10 text-[11px] font-mono"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
