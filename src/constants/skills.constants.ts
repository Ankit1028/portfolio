import type { SkillCategory } from "@/types/skills.types";
import {
  SiReact,
  SiExpo,
  SiAndroid,
  SiAndroidstudio,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiGraphql,
  SiJsonwebtokens,
  SiMysql,
  SiMongodb,
  SiFirebase,
  SiRedux,
  SiGit,
  SiGithub,
  SiPostman,
  SiFigma,
} from "react-icons/si";
import { DiJava, DiVisualstudio } from "react-icons/di";
import { TbApi, TbPlugConnected, TbArrowsShuffle } from "react-icons/tb";

/** Order matches the bento layout in Skills.tsx (wide, -, tall, -, -, -). */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React.js", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript ES6+", icon: SiJavascript },
      { name: "HTML5 / CSS3", icon: SiHtml5 },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Bootstrap", icon: SiBootstrap },
    ],
  },
  {
    category: "Mobile",
    skills: [
      { name: "React Native", icon: SiReact },
      { name: "Expo", icon: SiExpo },
      { name: "Java (Android)", icon: DiJava },
      { name: "Native Modules", icon: SiAndroid },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "PHP", icon: SiPhp },
      { name: "REST APIs", icon: TbApi },
      { name: "GraphQL", icon: SiGraphql },
      { name: "JWT Auth", icon: SiJsonwebtokens },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MySQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Firebase RTDB", icon: SiFirebase },
    ],
  },
  {
    category: "State & Integrations",
    skills: [
      { name: "Redux Toolkit", icon: SiRedux },
      { name: "Context API", icon: SiReact },
      { name: "Payment Gateways (3D Secure)", icon: TbPlugConnected },
      { name: "CI/CD", icon: TbArrowsShuffle },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
      { name: "Figma", icon: SiFigma },
      { name: "Android Studio", icon: SiAndroidstudio },
      { name: "VS Code", icon: DiVisualstudio },
    ],
  },
];
