import { useState, type ChangeEvent, type FormEvent } from "react";
import { Check, Copy, Send } from "lucide-react";
import { CONTACT_FORM_ENDPOINT, INITIAL_CONTACT_FORM_DATA } from "@/constants/contact.constants";
import { PROFILE } from "@/constants/profile.constants";
import type { ContactFormData } from "@/types/contact.types";

type Status = "idle" | "sending" | "sent" | "failed" | "handed-over";

const INPUT =
  "w-full bg-white/[0.03] backdrop-blur-glass border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/65 focus:outline-none focus:border-lime focus:ring-1 focus:ring-lime transition-colors";

/** Fields above the message. Order matters: it is the tab order. */
const FIELDS = [
  { name: "name", label: "Name", placeholder: "Your name", autoComplete: "name", type: "text" },
  { name: "email", label: "Email", placeholder: "you@example.com", autoComplete: "email", type: "email" },
  { name: "subject", label: "Subject", placeholder: "Project idea, role, collaboration…", autoComplete: "off", type: "text" },
] as const;

const signed = (form: ContactFormData) => `${form.message}\n\n${form.name} (${form.email})`;

/**
 * With PROFILE.contactFormKey set, messages are sent from the page. Without it,
 * the visitor's email app opens with the message filled in. A page can't tell
 * whether that worked, so it offers to copy the message as well.
 */
export const ContactForm = () => {
  const [form, setForm] = useState<ContactFormData>(INITIAL_CONTACT_FORM_DATA);
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));
    if (status !== "idle") setStatus("idle");
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setCopied(false);

    if (!PROFILE.contactFormKey) {
      window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(signed(form))}`;
      setStatus("handed-over");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: PROFILE.contactFormKey, ...form }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message);
      setForm(INITIAL_CONTACT_FORM_DATA);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${PROFILE.email}\nSubject: ${form.subject}\n\n${signed(form)}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid md:grid-cols-2 gap-5">
      {FIELDS.map(({ label, ...field }) => (
        <div key={field.name} className={field.name === "subject" ? "md:col-span-2" : ""}>
          <label htmlFor={`contact-${field.name}`} className="mono-label mb-2 block">{label}</label>
          <input {...field} id={`contact-${field.name}`} required value={form[field.name]} onChange={onChange} className={INPUT} />
        </div>
      ))}

      <div className="md:col-span-2">
        <label htmlFor="contact-message" className="mono-label mb-2 block">Message</label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={onChange}
          placeholder="Tell me about it…"
          className={`${INPUT} resize-y min-h-36`}
        />
      </div>

      <button
        type="submit"
        aria-disabled={status === "sending"}
        className="neon-button md:col-span-2 w-full inline-flex items-center justify-center gap-2"
      >
        {status === "sending" ? "Sending…" : "Send Message"} <Send className="w-4 h-4" aria-hidden />
      </button>

      <div role="status" className="md:col-span-2 text-center text-sm text-white/80 empty:hidden">
        {status === "sent" && "Your message is on its way. I'll reply by email."}
        {status === "failed" && "Your message didn't send, and it's still here. Try again, or copy it and email me."}
        {status === "handed-over" && "Your email app should be open with this message. Nothing opened? Copy it and email me."}
      </div>

      {(status === "failed" || status === "handed-over") && (
        <button
          type="button"
          onClick={copy}
          className="ghost-button md:col-span-2 justify-self-center inline-flex items-center gap-2 !py-3 !px-5 text-sm"
        >
          {copied ? <Check className="w-4 h-4" aria-hidden /> : <Copy className="w-4 h-4" aria-hidden />}
          <span aria-live="polite">{copied ? "Copied" : "Copy message"}</span>
        </button>
      )}

      <p className="md:col-span-2 text-center text-sm text-white/70">
        {PROFILE.contactFormKey ? "Or write directly to " : "Opens your email app. Or write directly to "}
        <a href={`mailto:${PROFILE.email}`} className="contact-email text-lime underline underline-offset-4">
          {PROFILE.email}
        </a>
      </p>
    </form>
  );
};
