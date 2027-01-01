import type { Project } from "@/types/projects.types";

export const PROJECTS: Project[] = [
  {
    title: "Hospital Information System",
    description:
      "Enterprise healthcare portal for a live client: outpatient and inpatient workflows, patient registration, billing, appointments and inventory, with strict data integrity, multi-user role-based access and real-time reporting.",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "REST API", "Role-based access"],
    category: "Web / Healthcare",
    parts: ["Patient registration", "Appointments", "Outpatient and inpatient care", "Billing", "Inventory", "Real-time reports"],
    link: "", // live site, store listing or repo — card becomes clickable when set
  },
  {
    title: "Recharge & Bill Payment App",
    description:
      "Multi-service utility app for mobile recharges and electricity/water bill payments, with 3D Secure payments, signed-in sessions and full transaction history.",
    tech: ["React Native", "Redux Toolkit", "3D Secure", "REST API", "JWT"],
    category: "Mobile / Fintech",
    link: "",
  },
  {
    title: "Medicine & Essentials Shopping App",
    description:
      "Production e-commerce app with real-time Firebase inventory sync, cart management and order tracking, built so concurrent sessions transact without conflicts.",
    tech: ["React Native", "Redux", "Firebase", "REST API"],
    category: "Mobile / Commerce",
    link: "",
  },
  {
    title: "Caffeine Kraft",
    description:
      "Coffee discovery app with browsing, search, favourites and a cart, built to production UI standards with reusable components.",
    tech: ["React Native", "Expo", "Context API"],
    category: "Mobile",
    link: "https://github.com/Ankit1028/CaffieneKraft",
    linkLabel: "See the code",
  },
];
