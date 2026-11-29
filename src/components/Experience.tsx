import { motion } from "framer-motion";
import { EXPERIENCES, EDUCATION } from "@/constants/experience.constants";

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
          <span className="status-dot" /> // Experience
        </div>
        <h2 className="text-5xl lg:text-7xl font-light tracking-[-0.05em] leading-[0.95]">
          Where I've{" "}
          <span className="italic text-lime-gradient">shipped</span>.
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-4">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card-lg p-6 lg:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                <div>
                  <div className="mono-label mb-2">0{i + 1} / role</div>
                  <h3 className="text-2xl font-light tracking-tight">
                    {exp.role}
                  </h3>
                  <div className="text-white/60">{exp.company}</div>
                </div>
                <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/70 h-fit">
                  {exp.period}
                </div>
              </div>

              <p className="text-white/60 mb-4">{exp.description}</p>

              <ul className="space-y-2">
                {exp.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-white/80 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime mt-2 shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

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
              // Education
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
                // Coursework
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
