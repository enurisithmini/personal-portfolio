
import type { IconType } from "react-icons";

import {
  FaJava,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiKotlin,
  SiReact,
  SiHtml5,
  SiTailwindcss,
  SiVite,
  SiSpringboot,
  SiAndroid,
  SiJetpackcompose,
  SiMysql,
  SiPostgresql,
  SiFirebase,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiApachemaven,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiFigma,
} from "react-icons/si";

import type { Skill } from "../../types/skill";

const technologyIcons: Record<string, IconType> = {
  java: FaJava,
  cplusplus: SiCplusplus,
  python: SiPython,
  javascript: SiJavascript,
  typescript: SiTypescript,
  kotlin: SiKotlin,
  react: SiReact,
  html5: SiHtml5,
  css3: FaCss3Alt,
  tailwindcss: SiTailwindcss,
  vite: SiVite,
  springboot: SiSpringboot,
  android: SiAndroid,
  jetpackcompose: SiJetpackcompose,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  firebase: SiFirebase,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
  postman: SiPostman,
  maven: SiApachemaven,
  numpy: SiNumpy,
  pandas: SiPandas,
  scikitlearn: SiScikitlearn,
  figma: SiFigma,
};

interface SkillBadgeProps {
  skill: Skill;
}

export default function SkillBadge({
  skill,
}: SkillBadgeProps) {
  const Icon = skill.iconSlug
    ? technologyIcons[skill.iconSlug]
    : undefined;

  return (
    <span
      className="
        inline-flex items-center gap-2
        rounded-lg border border-border
        bg-background px-3 py-2
        text-sm text-foreground
        hover:border-primary/50
        hover:bg-primary/5
        transition-colors duration-200
      "
    >
      {Icon && (
        <Icon
          size={16}
          className="shrink-0 text-primary"
          aria-hidden="true"
        />
      )}

      {skill.name}
    </span>
  );
}
