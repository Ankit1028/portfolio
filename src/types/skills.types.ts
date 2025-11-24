import { IconType } from "react-icons";

export interface Skill {
  name: string;
  level: number;
  icon?: IconType | IconType[];
}

export interface SkillCategory {
  category: string;
  color: string;
  skills: Skill[];
}

