import { motion } from "framer-motion";

export const Skills = () => {
  const skillCategories = [
    {
      category: "Languages",
      color: "bg-primary",
      skills: [
        { name: "JavaScript", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "Java", level: 80 },
        { name: "PHP", level: 75 },
        { name: "C++", level: 70 },
      ],
    },
    {
      category: "Frontend",
      color: "bg-secondary",
      skills: [
        { name: "React.js", level: 90 },
        { name: "HTML/CSS", level: 90 },
      ],
    },
    {
      category: "Mobile",
      color: "bg-accent",
      skills: [
        { name: "React Native", level: 90 },
        { name: "Android", level: 75 },
      ],
    },
    {
      category: "Backend",
      color: "bg-primary",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 80 },
        { name: "Firebase", level: 80 },
      ],
    },
    {
      category: "Database",
      color: "bg-secondary",
      skills: [
        { name: "MongoDB", level: 80 },
        { name: "MySQL", level: 75 },
      ],
    },
    {
      category: "Tools",
      color: "bg-accent",
      skills: [
        { name: "Git", level: 85 },
        { name: "GitHub", level: 85 },
        { name: "VS Code", level: 90 },
      ],
    },
  ];

  return (
    <section className="py-20 px-4 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 bg-accent text-accent-foreground border-4 border-foreground shadow-brutal-sm mb-6">
            <span className="text-sm font-bold uppercase tracking-wider">My Skills</span>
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
          {skillCategories.map((category, index) => (
            <motion.div 
              key={index} 
              className="brutal-card bg-card p-6"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={`inline-block px-4 py-2 ${category.color} border-4 border-foreground mb-6`}>
                <h3 className="text-xl font-bold">{category.category}</h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="font-bold">{skill.name}</span>
                      <span className="font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-3 bg-muted border-2 border-foreground">
                      <div
                        className={`h-full ${category.color} border-r-2 border-foreground transition-all`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
