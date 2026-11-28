import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { INITIAL_CONTACT_FORM_DATA } from "@/constants/contact.constants";
import { PROFILE } from "@/constants/profile.constants";
import { SOCIAL_LINKS } from "@/constants/footer.constants";
import type { ContactFormData } from "@/types/contact.types";

/**
 * No backend: submitting opens the visitor's mail app with the message
 * pre-filled and addressed to PROFILE.email. To receive messages without a
 * mail app, swap handleSubmit for a Formspree / Web3Forms POST.
 */
export const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_CONTACT_FORM_DATA);
  const hasEmail = Boolean(PROFILE.email);
  const otherLinks = SOCIAL_LINKS.filter((l) => l.label !== "Email");

  if (!hasEmail && otherLinks.length === 0) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `${formData.message}\n\n— ${formData.name} (${formData.email})`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const inputCls =
    "w-full bg-white/[0.03] backdrop-blur-glass border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-lime focus:ring-1 focus:ring-lime transition-colors";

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
            <span className="status-dot" /> // Contact
          </div>
          <h2 className="text-5xl lg:text-7xl font-light tracking-[-0.05em] leading-[0.95]">
            Let's build something{" "}
            <span className="italic text-lime-gradient">amazing</span>.
          </h2>
          <p className="text-lg text-white/65 mt-6">
            Got a project or role in mind? Drop a line — I read every message.
          </p>
        </motion.div>

        {hasEmail && (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass-card-lg p-8 lg:p-10 space-y-5"
          >
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="mono-label mb-2 block">// Name</label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mono-label mb-2 block">// Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="mono-label mb-2 block">// Subject</label>
              <input
                id="contact-subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project idea, role, collaboration…"
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mono-label mb-2 block">// Message</label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about it…"
                className={`${inputCls} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="neon-button w-full inline-flex items-center justify-center gap-2"
            >
              Send Message <Send className="w-4 h-4" aria-hidden />
            </button>
            <p className="text-center text-xs text-white/50">
              Opens your email app — or write directly to{" "}
              <a href={`mailto:${PROFILE.email}`} className="text-lime hover:underline">
                {PROFILE.email}
              </a>
            </p>
          </motion.form>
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
