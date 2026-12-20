import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { PROFILE } from "@/constants/profile.constants";
import { EXPERIENCES, YEARS_OF_EXPERIENCE } from "@/constants/experience.constants";

const STACK = ["React Native", "React.js", "Node.js", "PHP", "MySQL", "Firebase"];

/** Glass theme hero card: profile as floating code panels. Decorative. */
export const HeroCodeCard = () => {
  const current = EXPERIENCES[0];

  return (
    <div className="glass-card-lg p-6 overflow-hidden" aria-hidden>
      <div className="flex gap-1.5 mb-6">
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="w-2.5 h-2.5 rounded-full bg-lime" />
      </div>

      {/* Card 1 — profile as code */}
      <motion.div
        className="glass-card p-4 mb-4 animate-float"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="mono-label mb-2">ankit.ts</div>
        <pre className="text-xs text-white/80 font-mono leading-relaxed whitespace-pre-wrap">
          <span className="text-lime">const</span> ankit = {"{"}
          {"\n"}  role: <span className="text-accent2">"{PROFILE.role}"</span>,
          {"\n"}  focus: [<span className="text-accent2">"Web"</span>, <span className="text-accent2">"Mobile"</span>],
          {"\n"}  based: <span className="text-accent2">"{PROFILE.location}"</span>,
          {"\n"}{"}"};
        </pre>
      </motion.div>

      {/* Card 2 — current role + experience */}
      <motion.div
        className="glass-card p-5 mb-4 animate-float-delayed"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="mono-label mb-1">Currently</div>
            <div className="text-xl font-medium tracking-tight">{current.role}</div>
            <div className="text-sm text-white/60">@ {current.company}</div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-semibold tracking-tight text-lime">
              {YEARS_OF_EXPERIENCE}+
            </div>
            <div className="mono-label">yrs exp</div>
          </div>
        </div>
      </motion.div>

      {/* Card 3 — stack */}
      <motion.div
        className="glass-card p-4 animate-float-slow"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="mono-label">stack</div>
          <div className="flex items-center gap-1 text-xs text-white/50">
            <MapPin className="w-3 h-3" /> {PROFILE.location}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {STACK.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-white/80"
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
