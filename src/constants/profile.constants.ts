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

  /**
   * Sends contact messages straight from the page. Get a free access key for your
   * email at https://web3forms.com and paste it here (it is meant to be public).
   * While empty, the form opens the visitor's email app instead.
   */
  contactFormKey: "",

  /** Path to your resume in /public, e.g. "/Ankit_Maurya_Resume.pdf". Hidden until set. */
  resumeUrl: "/Ankit_Maurya_Resume.pdf",

  github: "https://github.com/Ankit1028",
  linkedin: "https://www.linkedin.com/in/ankitmaurya28/",
  twitter: "",  // optional

  /** Short status shown in the nav, e.g. "Open to opportunities". Hidden when empty. */
  availability: "",
} satisfies Record<string, string>;
