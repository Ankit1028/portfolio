import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import type { SocialLink } from "@/types/footer.types";

export const SOCIAL_LINKS: SocialLink[] = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Mail, href: "#", label: "Email" },
];

