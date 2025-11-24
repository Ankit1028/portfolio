import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/constants/skills.constants";

export const Skills = () => {
  return (
    <section className="py-20 px-4 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 bg-accent text-accent-foreground border-4 border-foreground shadow-brutal-sm mb-6">
            <span className="text-sm font-bold uppercase tracking-wider">
              My Skills
            </span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold">
            Technologies I work with to bring{" "}
            <span className="inline-block bg-primary px-4 py-2 border-4 border-foreground">
              ideas
            </span>{" "}
            to life
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={index}
              className="brutal-card bg-card p-6"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.2 },
              }}
            >
              <div
                className={`inline-block px-4 py-2 ${category.color} border-4 border-foreground mb-6`}
              >
                <h3 className="text-xl font-bold">{category.category}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => {
                  const icons = skill.icon
                    ? Array.isArray(skill.icon)
                      ? skill.icon
                      : [skill.icon]
                    : [];
                  return (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.1 + skillIndex * 0.05,
                      }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {icons.length > 0 && (
                            <div className="flex items-center gap-1">
                              {icons.map((IconComponent, iconIndex) => (
                                <motion.div
                                  key={iconIndex}
                                  whileHover={{
                                    scale: 1.3,
                                    rotate: [0, -10, 10, -10, 0],
                                    transition: { duration: 0.3 },
                                  }}
                                  whileTap={{ scale: 0.9 }}
                                >
                                  <IconComponent className="w-5 h-5" />
                                </motion.div>
                              ))}
                            </div>
                          )}
                          <span className="font-bold">{skill.name}</span>
                        </div>
                        <span className="font-bold">{skill.level}%</span>
                      </div>
                      <div className="h-3 bg-muted border-2 border-foreground overflow-hidden">
                        <motion.div
                          className={`h-full ${category.color} border-r-2 border-foreground`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1,
                            delay: index * 0.1 + skillIndex * 0.1,
                            ease: "easeOut",
                          }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
