import { IconType } from "react-icons";

export interface Skill {
  name: string;
  icon?: IconType;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}
