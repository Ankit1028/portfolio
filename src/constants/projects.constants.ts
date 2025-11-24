import type { Project } from "@/types/projects.types";

export const PROJECTS: Project[] = [
  {
    title: "InventLife App",
    description: "An essentials & medicine shopping app with full cart/order flow",
    tech: ["React Native", "Redux", "Firebase"],
    color: "bg-primary",
    category: "React Native",
  },
  {
    title: "BMobileGo – Recharge & Bill Pay App",
    description: "Recharge utility app with secure payment flow",
    tech: ["React Native", "Redux Toolkit", "Razorpay 3DS"],
    color: "bg-secondary",
    category: "React Native",
  },
  {
    title: "PG Admin Panel",
    description: "Full-stack PG/hostel booking dashboard",
    tech: ["PHP", "MySQL", "React.js"],
    color: "bg-accent",
    category: "PHP",
  },
  {
    title: "Caffeine Kraft",
    description: "A modern coffee catalog cart app",
    tech: ["React Native", "Expo", "Context API"],
    color: "bg-primary",
    category: "React Native",
  },
];

