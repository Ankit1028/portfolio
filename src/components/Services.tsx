import { Smartphone, Globe } from "lucide-react";
import { motion } from "framer-motion";

export const Services = () => {
  const services = [
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Crafting seamless and user-friendly mobile applications for iOS and Android platforms.",
      color: "bg-primary",
    },
    {
      icon: Globe,
      title: "Web Development",
      description: "Designing responsive and engaging websites tailored to user needs and modern standards.",
      color: "bg-secondary",
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 bg-accent text-accent-foreground border-4 border-foreground shadow-brutal-sm mb-6">
            <span className="text-sm font-bold uppercase tracking-wider">Services</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold">
            Transforming ideas into{" "}
            <span className="inline-block bg-primary px-4 py-2 border-4 border-foreground">
              intuitive
            </span>{" "}
            digital experiences
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className={`brutal-card ${service.color} p-8 hover:translate-y-[-4px] transition-transform`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="inline-block p-4 bg-card border-4 border-foreground mb-6">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
                <p className="text-lg">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
