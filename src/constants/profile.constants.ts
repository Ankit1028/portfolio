/**
 * Your real details — the single place to edit.
 * Anything left as an empty string is HIDDEN on the site (no dead "#" links).
 */
export const PROFILE = {
  name: "Ankit Maurya",
  role: "Full-Stack Developer",
  location: "Delhi, India",

  /** Public contact email. Powers the contact form (opens the visitor's mail app) and the email icon. */
  email: "28ankitmaurya@gmail.com",

  /** Path to your resume in /public, e.g. "/Ankit_Maurya_Resume.pdf". Hidden until set. */
  resumeUrl: "/Ankit_Maurya_Resume.pdf",

  github: "https://github.com/Ankit1028",
  linkedin: "https://www.linkedin.com/in/ankitmaurya28/",
  twitter: "",  // optional

  /** Short status shown in the nav, e.g. "Open to opportunities". Hidden when empty. */
  availability: "",
} as const;
