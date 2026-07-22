import { motion } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Discover",
    body: "Deep-dive into goals, users, constraints. Map the real problem before touching code.",
  },
  {
    n: "02",
    title: "Design",
    body: "Prototype in high fidelity. Systems, not screens — components that scale with the product.",
  },
  {
    n: "03",
    title: "Deliver",
    body: "Ship in tight iterations. Measure, refine, and hand off with documentation that lasts.",
  },
];

export const Methodology = () => {
  return (
    <div className="bg-[#e5e5e5] text-black rounded-t-[4rem] mt-8 relative overflow-hidden">
      <div className="px-4 sm:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — steps */}
          <div className="space-y-10">
            <div className="mono-label" style={{ color: "rgba(0,0,0,0.5)" }}>
              // Methodology
            </div>
            <h2 className="text-5xl lg:text-7xl font-light tracking-[-0.05em] leading-[0.95] text-black">
              A process built for{" "}
              <span className="italic">clarity</span>.
            </h2>

            <div className="space-y-8 pt-6">
              {STEPS.map((s, i) => (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="shrink-0 w-14 h-14 rounded-full border border-black/20 flex items-center justify-center font-mono text-sm">
                    {s.n}
                  </div>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight mb-2">
                      {s.title}
                    </h3>
                    <p className="text-black/60 leading-relaxed max-w-md">
                      {s.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — portrait + testimonial */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-square max-w-md mx-auto w-full"
          >
            <div
              className="absolute inset-0 rounded-full overflow-hidden grayscale"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, #4a4a4a, #1a1a1a 70%)",
              }}
            >
              <div className="absolute inset-0 noise-overlay" />
            </div>
            {/* Testimonial glass card */}
            <div
              className="absolute -bottom-4 -left-4 right-8 p-6 rounded-3xl backdrop-blur-glass border"
              style={{
                background: "rgba(255, 255, 255, 0.7)",
                borderColor: "rgba(0, 0, 0, 0.1)",
              }}
            >
              <p className="text-sm leading-relaxed text-black/80 mb-3">
                "Ankit turned a rough spec into a production-ready mobile app in
                weeks. Clean code, thoughtful UX, and shipped on time."
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold">Novoinvent Team</div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-black/50">
                    Product Lead
                  </div>
                </div>
                <div className="text-lg">★★★★★</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
