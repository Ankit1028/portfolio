import type { Experience, Education } from "@/types/experience.types";

export const EXPERIENCES: Experience[] = [
  {
    role: "Software Developer",
    company: "Novoinvent",
    period: "Jun 2023 – Present",
    description: "Remote · Full-time. Full-stack across an enterprise healthcare portal and cross-platform mobile apps.",
    highlights: [
      "Leading end-to-end development of an enterprise Hospital Information System (PHP, MySQL, JavaScript): outpatient and inpatient management, multi-step registration and billing, appointment scheduling, and department-wise role-based access for a live healthcare client.",
      "Architected and delivered 3+ React Native apps (iOS & Android) with geolocation tracking, background tasks, offline-first storage and native Java bridge modules.",
      "Built reusable modules for 3D Secure payment gateways, Firebase Realtime DB, push notifications (FCM) and Google Maps SDK, cutting integration effort by ~20% per feature.",
      "Drove a 30% reduction in production bugs through structured code reviews, modular architecture and better test coverage.",
      "Delivered pixel-perfect Figma-to-code UIs (<5% design deviation) with product and design teams in Agile sprints.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Novoinvent",
    period: "Dec 2022 – May 2023",
    description: "Remote. Shipped production features within the first three months.",
    highlights: [
      "Shipped 2 production features (user authentication flow and push notification system) within the first 3 months.",
      "Reduced onboarding drop-off by ~25% by integrating optimised third-party authentication and navigation libraries.",
      "Delivered across 5 consecutive Agile sprints with zero missed deadlines.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "AIST",
    period: "Aug 2022 – Oct 2022",
    description: "Remote.",
    highlights: [
      "Built and deployed 10+ responsive web pages (HTML5, CSS3, JavaScript), standardising UI patterns and improving cross-device usability.",
    ],
  },
];

export const EDUCATION: Education = {
  degree: "Bachelor of Technology in Information Technology",
  institution: "University School of Information, Communication & Technology (USICT), GGSIPU",
  period: "2019 – 2023",
  location: "Delhi",
  cgpa: "8.49",
  courses: ["Data Structures & Algorithms", "Operating Systems", "Databases", "Software Engineering", "Computer Networks", "Web Development"],
};

/** Start of continuous professional work (Novoinvent internship, Dec 2022). Keeps "years of experience" current. */
export const CAREER_START = new Date(2022, 11, 1);

export const YEARS_OF_EXPERIENCE = Math.floor(
  (Date.now() - CAREER_START.getTime()) / (365.25 * 24 * 60 * 60 * 1000)
);
