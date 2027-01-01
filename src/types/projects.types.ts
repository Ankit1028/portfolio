export interface Project {
  title: string;
  description: string;
  tech: string[];
  category: string;
  /** Live site, store listing, or repo. When empty the card is not clickable. */
  link?: string;
  /** Text for the link, e.g. "See the code" */
  linkLabel?: string;
  /** A real screenshot in /public */
  image?: { src: string; alt: string };
  /** What the system covers. Shown for the first project. */
  parts?: string[];
}
