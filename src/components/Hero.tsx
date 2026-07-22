import { motion } from "framer-motion";
import { ArrowUpRight, Download, Sparkles } from "lucide-react";

export const Hero = () => {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="px-4 sm:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32 relative">
      <div className="grid grid-cols-12 gap-6 items-center">
        {/* Left — text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="col-span-12 lg:col-span-7 space-y-8"
        >
          <div className="status-tag">
            <span className="status-dot" />
            // AI-Powered Software Developer / v2026
          </div>

          <h1 className="text-[3.5rem] sm:text-[5rem] lg:text-[7.5rem] leading-[0.9] lg:leading-[0.85] tracking-[-0.06em] font-light">
            Hey, I'm{" "}
            <span className="italic font-medium text-lime-gradient">
              Ankit
            </span>
            <br />
            building{" "}
            <span className="italic font-medium text-lime-gradient">
              digital
            </span>{" "}
            things.
          </h1>

          <p className="text-lg lg:text-xl text-white/60 max-w-xl leading-relaxed">
            Software developer crafting scalable, high-performance web & mobile
            experiences. React Native, full-stack, and thoughtful interfaces —
            shipped end to end.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => scrollTo("projects")}
              className="neon-button inline-flex items-center gap-2"
            >
              View Projects <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="/ankit-maurya-resume.txt"
              download
              className="ghost-button inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Download CV
            </a>
          </div>
        </motion.div>

        {/* Right — glass mockup */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="col-span-12 lg:col-span-5 relative h-[440px] lg:h-[560px]"
        >
          <div className="absolute inset-0 glass-card-lg p-6 overflow-hidden">
            {/* mock browser dots */}
            <div className="flex gap-1.5 mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-lime" />
            </div>

            {/* Floating card 1 — code snippet */}
            <motion.div
              className="glass-card p-4 mb-4 animate-float"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="mono-label mb-2">component.tsx</div>
              <pre className="text-xs text-white/80 font-mono leading-relaxed">
{`export const App = () => (
  <Interface intent="ship" />
);`}
              </pre>
            </motion.div>

            {/* Floating card 2 — stats */}
            <motion.div
              className="glass-card p-5 mb-4 animate-float-delayed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
            >
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="mono-label mb-1">Deploys / week</div>
                  <div className="text-3xl font-semibold tracking-tight">
                    24
                    <span className="text-lime text-lg ml-2">↑ 12%</span>
                  </div>
                </div>
                <div className="flex items-end gap-1 h-10">
                  {[35, 60, 45, 80, 55, 90, 70].map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}%` }}
                      className="w-1.5 rounded-full bg-lime/70"
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Floating card 3 — tech pills */}
            <motion.div
              className="glass-card p-4 animate-float-slow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <div className="mono-label mb-3">stack</div>
              <div className="flex flex-wrap gap-2">
                {["React Native", "TypeScript", "Node", "Firebase"].map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* AI Cursor pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
              className="absolute bottom-8 right-6 px-3 py-1.5 rounded-full bg-lime text-black text-xs font-mono font-semibold flex items-center gap-1.5 shadow-[0_0_20px_rgba(204,255,0,0.5)]"
            >
              <Sparkles className="w-3 h-3" />
              AI CURSOR
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
