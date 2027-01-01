import { Slashes } from "@/components/Slashes";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/constants/skills.constants";
import { MagicBento, MagicBentoCard } from "@/components/MagicBento";

/**
 * Bento placement per category index (see SKILL_CATEGORIES order).
 * Desktop (4 cols): [wide][ ][tall] / [ ][ ][ ][tall]
 * Tablet  (2 cols): [wide] / [ ][ ] / [ ][ ] / [wide]
 */
const LAYOUT = [
  "sm:col-span-2",
  "",
  "lg:row-span-2",
  "",
  "",
  "sm:col-span-2 lg:col-span-1",
];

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
          <span className="status-dot" /> <Slashes /> Toolkit
        </div>
        <h2 className="text-5xl lg:text-7xl font-light tracking-[-0.05em] leading-[0.95]">
          What I{" "}
          <span className="italic text-lime-gradient">build</span> with.
        </h2>
      </motion.div>

      <MagicBento>
        {SKILL_CATEGORIES.map((cat, i) => {
          const tall = LAYOUT[i]?.includes("row-span-2");
          return (
            // Entrance animation on the wrapper so it never fights the card's tilt transform
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={LAYOUT[i] ?? ""}
            >
              <MagicBentoCard>
                <div className={`skill-group p-6 lg:p-7 h-full flex flex-col gap-6 ${tall ? "" : "justify-between"}`}>
                  <div>
                    <div className="mono-label mb-2">
                      <span className="code-mark">0{i + 1} / </span>{cat.skills.length} tools
                    </div>
                    <h3 className={`${tall || i === 0 ? "text-3xl" : "text-2xl"} font-medium tracking-tight`}>
                      {cat.category}
                    </h3>
                  </div>

                  <ul className={`flex flex-wrap gap-2 ${tall ? "lg:flex-col lg:items-start" : ""}`}>
                    {cat.skills.map((skill) => {
                      const Icon = skill.icon;
                      return (
                        <li
                          key={skill.name}
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/85"
                        >
                          {Icon && <Icon className="w-4 h-4 text-lime" aria-hidden />}
                          {skill.name}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </MagicBentoCard>
            </motion.div>
          );
        })}
      </MagicBento>
    </div>
  );
};
