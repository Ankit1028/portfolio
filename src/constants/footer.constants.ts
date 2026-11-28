import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import type { SocialLink } from "@/types/footer.types";
import { PROFILE } from "./profile.constants";

/** Only links that are filled in PROFILE are shown. */
export const SOCIAL_LINKS: SocialLink[] = [
  { icon: Github, href: PROFILE.github, label: "GitHub" },
  { icon: Linkedin, href: PROFILE.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: PROFILE.twitter, label: "Twitter" },
  { icon: Mail, href: PROFILE.email ? `mailto:${PROFILE.email}` : "", label: "Email" },
].filter((l) => l.href);
