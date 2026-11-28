import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/constants/skills.constants";

export const Skills = () => {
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
          <span className="status-dot" /> // Toolkit
        </div>
        <h2 className="text-5xl lg:text-7xl font-light tracking-[-0.05em] leading-[0.95]">
          Technologies I use to bring{" "}
          <span className="italic text-lime-gradient">ideas</span> to life.
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SKILL_CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass-card-lg p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="mono-label">0{i + 1} / stack</div>
              <h3 className="text-xl font-medium tracking-tight">{cat.category}</h3>
            </div>

            <ul className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/85 hover:border-lime/40 transition-colors"
                  >
                    {Icon && <Icon className="w-4 h-4 text-lime" aria-hidden />}
                    {skill.name}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
