import { Slashes } from "@/components/Slashes";
import { motion } from "framer-motion";
import { ContactForm } from "@/components/ContactForm";
import { PROFILE } from "@/constants/profile.constants";
import { SOCIAL_LINKS } from "@/constants/footer.constants";

export const Contact = () => {
  const hasEmail = Boolean(PROFILE.email);
  const otherLinks = SOCIAL_LINKS.filter((l) => l.label !== "Email");

  if (!hasEmail && otherLinks.length === 0) return null;

  return (
    <div className="px-4 sm:px-8 py-24 lg:py-32 relative">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="status-tag justify-center mb-6">
            <span className="status-dot" /> <Slashes /> Contact
          </div>
          <h2 className="text-5xl lg:text-7xl font-light tracking-[-0.05em] leading-[0.95]">
            Tell me what you're{" "}
            <span className="italic text-lime-gradient">building</span>.
          </h2>
          <p className="text-lg text-white/65 mt-6">
            Got a project or role in mind? I read every message.
          </p>
        </motion.div>

        {hasEmail && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass-card-lg p-6 sm:p-8 lg:p-10"
          >
            <ContactForm />
          </motion.div>
        )}

        {otherLinks.length > 0 && (
          <div className="flex justify-center flex-wrap gap-3 mt-8">
            {otherLinks.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ghost-button inline-flex items-center gap-2 !py-3 !px-5 text-sm"
                >
                  <Icon className="w-4 h-4" aria-hidden /> {s.label}
                </a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
