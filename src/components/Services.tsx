import { Slashes } from "@/components/Slashes";
import { motion } from "framer-motion";
import { SERVICES } from "@/constants/services.constants";

export const Services = () => {
  return (
    <div className="px-4 sm:px-8 py-24 lg:py-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mb-16"
      >
        <div className="status-tag mb-6">
          <span className="status-dot" /> <Slashes /> Services
        </div>
        <h2 className="text-5xl lg:text-7xl font-light tracking-[-0.05em] leading-[0.95]">
          Mobile apps and web portals,{" "}
          <span className="italic text-lime-gradient">end to end</span>.
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-4">
        {SERVICES.map((service, i) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card-lg p-8 lg:p-10 group"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-lime group-hover:text-on-accent transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="mono-label code-mark">0{i + 1} / service</div>
              </div>
              <h3 className="text-3xl lg:text-4xl font-light tracking-tight mb-4">
                {service.title}
              </h3>
              <p className="text-white/60 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
