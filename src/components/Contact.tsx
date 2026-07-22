import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { INITIAL_CONTACT_FORM_DATA } from "@/constants/contact.constants";
import type { ContactFormData } from "@/types/contact.types";

export const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_CONTACT_FORM_DATA);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent",
      description: "Thanks for reaching out — I'll be in touch soon.",
    });
    setFormData(INITIAL_CONTACT_FORM_DATA);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const inputCls =
    "w-full bg-white/[0.03] backdrop-blur-glass border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-lime focus:ring-1 focus:ring-lime transition-colors";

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
          <p className="text-lg text-white/60 mt-6">
            Got a project in mind? Drop a line — I read every message.
          </p>
        </motion.div>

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
              <label className="mono-label mb-2 block">// Name</label>
              <input
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className={inputCls}
              />
            </div>
            <div>
              <label className="mono-label mb-2 block">// Email</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className="mono-label mb-2 block">// Subject</label>
            <input
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              placeholder="Project idea, collaboration…"
              className={inputCls}
            />
          </div>

          <div>
            <label className="mono-label mb-2 block">// Message</label>
            <textarea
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
            Send Message <Send className="w-4 h-4" />
          </button>
        </motion.form>
      </div>
    </div>
  );
};
