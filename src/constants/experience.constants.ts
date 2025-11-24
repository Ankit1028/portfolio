import type { Experience, Education } from "@/types/experience.types";

export const EXPERIENCES: Experience[] = [
  {
    role: "Software Developer",
    company: "Novoinvent",
    period: "June 2023 – Present",
    description: "React Native development for iOS & Android, Firebase, Google Maps, background services",
    highlights: [
      "Developed cross-platform mobile applications",
      "Integrated Firebase and Google Maps services",
      "Implemented background services and push notifications",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Novoinvent",
    period: "Dec 2022 – May 2023",
    description: "Cross-platform app features, API integration, scalable design",
    highlights: [
      "Built reusable UI components",
      "Integrated RESTful APIs",
      "Contributed to scalable architecture design",
    ],
  },
  {
    role: "Frontend Developer",
    company: "AIST",
    period: "Aug 2022 – Oct 2022",
    description: "Responsive web UIs, Third-party integration with design consistency",
    highlights: [
      "Developed responsive web interfaces",
      "Integrated third-party services",
      "Maintained design system consistency",
    ],
  },
];

export const EDUCATION: Education = {
  degree: "Bachelor of Technology in Information Technology",
  institution: "University School of Information, Communication & Technology (USICT), GGSIPU",
  period: "2019 – 2023",
  location: "Delhi",
  cgpa: "8.49",
  courses: ["DSA", "OS", "DBMS", "SE", "CN", "Web Development"],
};

