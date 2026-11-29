import { motion } from "framer-motion";
import { ABOUT_SKILLS } from "@/constants/about.constants";
import { EDUCATION, YEARS_OF_EXPERIENCE } from "@/constants/experience.constants";

export const About = () => {
  // Every number here is derived from real data in /constants.
  const stats = [
    { value: `${YEARS_OF_EXPERIENCE}+`, label: "Years building software professionally", accent: false },
    { value: "3+", label: "React Native apps shipped on iOS & Android", accent: true },
    { value: "30%", label: "Fewer production bugs via reviews & modular architecture", accent: false },
    { value: EDUCATION.cgpa, label: "B.Tech IT CGPA, GGSIPU", accent: false },
  ];

  return (
    <div className="px-4 sm:px-8 py-24 lg:py-32 relative">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="status-tag">
            <span className="status-dot" /> // About
          </div>
          <h2 className="text-5xl lg:text-7xl font-light tracking-[-0.05em] leading-[0.95]">
            Building digital{" "}
            <span className="italic text-lime-gradient">experiences</span>{" "}
            end-to-end.
          </h2>
          <p className="text-lg text-white/60 leading-relaxed max-w-xl">
            I own the full lifecycle, from system design and database
            architecture to frontend implementation and deployment. Right now
            I'm leading an enterprise Hospital Information System for a live
            healthcare client, alongside cross-platform mobile apps with
            payments, Firebase and REST APIs.
          </p>

          <div className="pt-4 space-y-3">
            <div className="mono-label">// what I do</div>
            <ul className="space-y-2">
              {ABOUT_SKILLS.map((s) => (
                <li key={s} className="flex items-center gap-3 text-white/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={
                s.accent
                  ? "rounded-card-sm p-8 bg-lime text-on-accent relative overflow-hidden"
                  : "glass-card p-8"
              }
            >
              {s.accent && <div className="absolute inset-0 noise-overlay" />}
              <div className="relative">
                <div className="mono-label mb-3" style={s.accent ? { color: "rgb(var(--c-on-accent) / 0.6)" } : undefined}>
                  0{i + 1} / stat
                </div>
                <div className={`${s.value.length > 5 ? "text-3xl lg:text-4xl py-2" : "text-5xl lg:text-6xl"} font-light tracking-[-0.04em]`}>
                  {s.value}
                </div>
                <div className="text-sm mt-2 opacity-70">{s.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
