import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { personal } from "../data/personal";

export default function SocialLinks() {
  const links = [
  {
    label: "GitHub",
    icon: FaGithub,
    href: personal.socials.github,
    external: true,
  },
  {
    label: "LinkedIn",
    icon: FaLinkedinIn,
    href: personal.socials.linkedin,
    external: true,
  },
  {
    label: "Email",
    icon: Mail,
    href: personal.socials.email
      ? `mailto:${personal.socials.email}`
      : "",
    external: false,
  },
];

  return (
    <div className="flex items-center gap-3">
      {links
        .filter((link) => Boolean(link.href))
        .map((link) => {
          const Icon = link.icon;

          return (
            <a
              key={link.label}
              href={link.href}
              target={
                link.external ? "_blank" : undefined
              }
              rel={
                link.external
                  ? "noopener noreferrer"
                  : undefined
              }
              aria-label={link.label}
              title={link.label}
              className="
                inline-flex items-center justify-center
                h-11 w-11 rounded-xl
                border border-border
                bg-surface text-muted
                hover:text-primary
                hover:border-primary/50
                transition-colors duration-200
              "
            >
              <Icon size={20} aria-hidden="true" />
            </a>
          );
        })}
    </div>
  );
}
