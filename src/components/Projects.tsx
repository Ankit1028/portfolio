import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const Projects = () => {
  const projects = [
    {
      title: "InventLife App",
      description: "An essentials & medicine shopping app with full cart/order flow",
      tech: ["React Native", "Redux", "Firebase"],
      color: "bg-primary",
      category: "React Native",
    },
    {
      title: "BMobileGo – Recharge & Bill Pay App",
      description: "Recharge utility app with secure payment flow",
      tech: ["React Native", "Redux Toolkit", "Razorpay 3DS"],
      color: "bg-secondary",
      category: "React Native",
    },
    {
      title: "PG Admin Panel",
      description: "Full-stack PG/hostel booking dashboard",
      tech: ["PHP", "MySQL", "React.js"],
      color: "bg-accent",
      category: "PHP",
    },
    {
      title: "Caffeine Kraft",
      description: "A modern coffee catalog cart app",
      tech: ["React Native", "Expo", "Context API"],
      color: "bg-primary",
      category: "React Native",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 bg-primary border-4 border-foreground shadow-brutal-sm mb-6">
            <span className="text-sm font-bold uppercase tracking-wider">Featured Projects</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold">
            Discover the projects that showcase my{" "}
            <span className="inline-block bg-secondary px-4 py-2 border-4 border-foreground transform -rotate-1">
              passion
            </span>{" "}
            for innovation
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index} 
              className="brutal-card bg-card p-0 overflow-hidden group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Project Image Placeholder */}
              <div className={`h-48 ${project.color} flex items-center justify-center border-b-4 border-foreground`}>
                <span className="text-4xl font-bold">{project.category}</span>
              </div>
              
              {/* Project Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="text-lg">{project.description}</p>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-muted border-2 border-foreground text-sm font-bold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Button className="brutal-button bg-foreground text-background hover:bg-foreground/90 w-full">
                  View Project
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
