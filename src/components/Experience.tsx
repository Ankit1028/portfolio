import { Briefcase, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export const Experience = () => {
  const experiences = [
    {
      role: "Software Developer",
      company: "Novoinvent",
      period: "June 2023 – Present",
      description: "React Native development for iOS & Android, Firebase, Google Maps, background services",
      highlights: [
        "Developed cross-platform mobile applications",
        "Integrated Firebase and Google Maps services",
        "Implemented background services and push notifications",
      ],
    },
    {
      role: "Software Developer Intern",
      company: "Novoinvent",
      period: "Dec 2022 – May 2023",
      description: "Cross-platform app features, API integration, scalable design",
      highlights: [
        "Built reusable UI components",
        "Integrated RESTful APIs",
        "Contributed to scalable architecture design",
      ],
    },
    {
      role: "Frontend Developer",
      company: "AIST",
      period: "Aug 2022 – Oct 2022",
      description: "Responsive web UIs, Third-party integration with design consistency",
      highlights: [
        "Developed responsive web interfaces",
        "Integrated third-party services",
        "Maintained design system consistency",
      ],
    },
  ];

  const education = {
    degree: "Bachelor of Technology in Information Technology",
    institution: "University School of Information, Communication & Technology (USICT), GGSIPU",
    period: "2019 – 2023",
    location: "Delhi",
    cgpa: "8.49",
    courses: ["DSA", "OS", "DBMS", "SE", "CN", "Web Development"],
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Experience Section */}
        <div className="mb-20">
          <div className="inline-block px-6 py-2 bg-secondary border-4 border-foreground shadow-brutal-sm mb-12">
            <span className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Experience
            </span>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index} 
                className="brutal-card bg-card p-6 hover:translate-x-2 transition-transform"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                    <div className="text-lg font-semibold text-muted-foreground">{exp.company}</div>
                  </div>
                  <div className="inline-block px-4 py-1 bg-primary border-2 border-foreground text-sm font-bold mt-2 md:mt-0">
                    {exp.period}
                  </div>
                </div>
                
                <p className="text-lg mb-4">{exp.description}</p>
                
                <ul className="space-y-2">
                  {exp.highlights.map((highlight, hIndex) => (
                    <li key={hIndex} className="flex items-start gap-3">
                      <span className="w-2 h-2 bg-accent border-2 border-foreground mt-2 flex-shrink-0"></span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div>
          <div className="inline-block px-6 py-2 bg-accent text-accent-foreground border-4 border-foreground shadow-brutal-sm mb-12">
            <span className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Education
            </span>
          </div>

          <motion.div 
            className="brutal-card bg-primary p-8"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold mb-2">{education.degree}</h3>
            <div className="text-xl font-semibold mb-4">{education.institution}</div>
            
            <div className="flex flex-wrap gap-4 mb-6">
              <span className="px-4 py-2 bg-card border-4 border-foreground font-bold">
                {education.period}
              </span>
              <span className="px-4 py-2 bg-card border-4 border-foreground font-bold">
                {education.location}
              </span>
              <span className="px-4 py-2 bg-secondary border-4 border-foreground font-bold">
                CGPA: {education.cgpa}
              </span>
            </div>

            <div>
              <div className="text-lg font-bold mb-3">Relevant Coursework:</div>
              <div className="flex flex-wrap gap-2">
                {education.courses.map((course, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-card border-2 border-foreground font-bold text-sm"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
