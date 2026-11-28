export interface Project {
  title: string;
  description: string;
  tech: string[];
  category: string;
  /** Live site, store listing, or repo. When empty the card is not clickable. */
  link?: string;
}
