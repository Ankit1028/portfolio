import { motion } from "framer-motion";
import { ABOUT_SKILLS } from "@/constants/about.constants";

export const About = () => {
  const stats = [
    { value: "3+", label: "Years Experience", accent: false },
    { value: "20+", label: "Projects Shipped", accent: true },
    { value: "100%", label: "Client Satisfaction", accent: false },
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
            I design and develop clean, high-performance interfaces with a bias
            for shipping. From product architecture to the final polish, every
            layer of the stack gets the same care.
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

        <div className="grid grid-cols-1 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={
                s.accent
                  ? "rounded-3xl p-8 bg-lime text-black relative overflow-hidden"
                  : "glass-card p-8"
              }
            >
              {s.accent && <div className="absolute inset-0 noise-overlay" />}
              <div className="relative">
                <div className="mono-label mb-3" style={s.accent ? { color: "rgba(0,0,0,0.6)" } : {}}>
                  0{i + 1} / stat
                </div>
                <div className="text-6xl lg:text-7xl font-light tracking-[-0.04em]">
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
