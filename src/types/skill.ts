import type { LucideIcon } from "lucide-react";

export interface Skill {
  name: string;
  iconSlug?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  skills: Skill[];
}