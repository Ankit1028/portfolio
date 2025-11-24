import type { SkillCategory } from "@/types/skills.types";
import {
  SiJavascript,
  SiTypescript,
  SiPhp,
  SiCplusplus,
  SiReact,
  SiHtml5,
  SiCss3,
  SiAndroid,
  SiNodedotjs,
  SiExpress,
  SiFirebase,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { DiJava, DiVisualstudio } from "react-icons/di";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    color: "bg-primary",
    skills: [
      { name: "JavaScript", level: 90, icon: SiJavascript },
      { name: "TypeScript", level: 85, icon: SiTypescript },
      { name: "Java", level: 80, icon: DiJava },
      { name: "PHP", level: 75, icon: SiPhp },
      { name: "C++", level: 70, icon: SiCplusplus },
    ],
  },
  {
    category: "Frontend",
    color: "bg-secondary",
    skills: [
      { name: "React.js", level: 90, icon: SiReact },
      { name: "HTML/CSS", level: 90, icon: [SiHtml5, SiCss3] },
    ],
  },
  {
    category: "Mobile",
    color: "bg-accent",
    skills: [
      { name: "React Native", level: 90, icon: SiReact },
      { name: "Android", level: 75, icon: SiAndroid },
    ],
  },
  {
    category: "Backend",
    color: "bg-primary",
    skills: [
      { name: "Node.js", level: 85, icon: SiNodedotjs },
      { name: "Express.js", level: 80, icon: SiExpress },
      { name: "Firebase", level: 80, icon: SiFirebase },
    ],
  },
  {
    category: "Database",
    color: "bg-secondary",
    skills: [
      { name: "MongoDB", level: 80, icon: SiMongodb },
      { name: "MySQL", level: 75, icon: SiMysql },
    ],
  },
  {
    category: "Tools",
    color: "bg-accent",
    skills: [
      { name: "Git", level: 85, icon: SiGit },
      { name: "GitHub", level: 85, icon: SiGithub },
      { name: "VS Code", level: 90, icon: DiVisualstudio },
    ],
  },
];
