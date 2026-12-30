
import Card from "./Card";
import SkillBadge from "./SkillBadge";

import type { SkillCategory } from "../../types/skill";

interface SkillCategoryCardProps {
  category: SkillCategory;
}

export default function SkillCategoryCard({
  category,
}: SkillCategoryCardProps) {
  const Icon = category.icon;

  return (
    <Card
      hoverable
      className="h-full p-6"
    >
      <div className="flex items-start gap-4 mb-6">
        <div
          className="
            flex items-center justify-center
            shrink-0 h-12 w-12
            rounded-xl bg-primary/10
            text-primary
          "
        >
          <Icon size={24} aria-hidden="true" />
        </div>

        <div>
          <h3
            className="
              font-heading text-lg
              font-semibold
            "
          >
            {category.title}
          </h3>

          <p
            className="
              mt-1 text-sm text-muted
              leading-relaxed
            "
          >
            {category.description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <SkillBadge
            key={skill.name}
            skill={skill}
          />
        ))}
      </div>
    </Card>
  );
}
