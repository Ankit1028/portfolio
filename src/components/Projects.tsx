import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { PROJECTS } from "@/constants/projects.constants";

export const Projects = () => {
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
          {PROJECTS.map((project, index) => (
            <motion.div 
              key={index} 
              className="brutal-card bg-card p-0 overflow-hidden group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.03,
                y: -8,
                transition: { duration: 0.3 }
              }}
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
