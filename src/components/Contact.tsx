import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent! 🎉",
      description: "Thanks for reaching out! I'll get back to you soon.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 bg-secondary border-4 border-foreground shadow-brutal-sm mb-6">
            <span className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 justify-center">
              <Mail className="w-4 h-4" />
              Contact
            </span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold mb-6">
            Let's Create Something{" "}
            <span className="inline-block bg-accent text-accent-foreground px-4 py-2 border-4 border-foreground transform rotate-1">
              Amazing
            </span>{" "}
            Together
          </h2>
          <p className="text-xl">
            Have a project in mind or just want to say hello? Feel free to reach out!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="brutal-card bg-card p-8 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-lg font-bold mb-2">
                Name
              </label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="brutal-input h-12"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-lg font-bold mb-2">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@example.com"
                required
                className="brutal-input h-12"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block text-lg font-bold mb-2">
              Subject
            </label>
            <Input
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Project Discussion"
              required
              className="brutal-input h-12"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-lg font-bold mb-2">
              Message
            </label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
              required
              rows={6}
              className="brutal-input resize-none"
            />
          </div>

          <Button
            type="submit"
            className="brutal-button bg-primary hover:bg-primary/90 text-primary-foreground w-full h-14 text-lg"
          >
            Send Message
            <Send className="ml-2 h-5 w-5" />
          </Button>
        </form>
      </div>
    </section>
  );
};
