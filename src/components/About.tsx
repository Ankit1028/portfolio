import { motion } from "framer-motion";
import { ABOUT_SKILLS } from "@/constants/about.constants";

export const About = () => {
  return (
    <section className="py-20 px-4 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-6 py-2 bg-secondary border-4 border-foreground shadow-brutal-sm">
              <span className="text-sm font-bold uppercase tracking-wider">
                About Me
              </span>
            </div>

            <h2 className="text-5xl lg:text-6xl font-bold leading-tight">
              Building Digital{" "}
              <span className="inline-block bg-primary px-4 py-2 border-4 border-foreground transform rotate-1">
                Experiences
              </span>
            </h2>

            <p className="text-lg leading-relaxed">
              I specialize in creating stunning user interfaces and developing
              high-quality applications that stand out. With a passion for clean
              code and innovative solutions, I transform ideas into digital
              reality.
            </p>

            <div className="space-y-3">
              <h3 className="text-2xl font-bold">What I Do</h3>
              <ul className="space-y-2">
                {ABOUT_SKILLS.map((skill, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="w-3 h-3 bg-accent border-2 border-foreground"></span>
                    <span className="text-lg">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Decorative Element */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              className="brutal-card bg-primary p-8"
              whileHover={{
                scale: 1.05,
                y: -8,
                transition: { duration: 0.3 },
              }}
            >
              <div className="text-6xl font-bold mb-4">3+</div>
              <div className="text-xl font-bold">Years of Experience</div>
            </motion.div>
            <motion.div
              className="brutal-card bg-secondary p-8"
              whileHover={{
                scale: 1.05,
                y: -8,
                transition: { duration: 0.3 },
              }}
            >
              <div className="text-6xl font-bold mb-4">20+</div>
              <div className="text-xl font-bold">Projects Completed</div>
            </motion.div>
            <motion.div
              className="brutal-card bg-accent text-accent-foreground p-8"
              whileHover={{
                scale: 1.05,
                y: -8,
                transition: { duration: 0.3 },
              }}
            >
              <div className="text-6xl font-bold mb-4">100%</div>
              <div className="text-xl font-bold">Client Satisfaction</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
