
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
}

export default function Card({
  children,
  className = "",
  hoverable = false,
}: CardProps) {
  return (
    <div
      className={`
        rounded-2xl border border-border
        bg-surface p-6
        transition-all duration-300

        ${hoverable
          ? "hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
          : ""
        }

        ${className}
      `}
    >
      {children}
    </div>
  );
}
