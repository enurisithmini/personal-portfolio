
interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`
        mb-10
        ${align === "center" ? "text-center" : "text-left"}
      `}
    >
      {label && (
        <p className="
          font-mono text-sm text-primary
          tracking-widest uppercase mb-3
        ">
          {label}
        </p>
      )}

      <h2 className="
        font-heading text-3xl md:text-4xl
        lg:text-5xl font-bold text-foreground
      ">
        {title}
      </h2>

      {description && (
        <p
          className={`
            mt-4 text-muted leading-relaxed max-w-2xl
            ${align === "center" ? "mx-auto" : ""}
          `}
        >
          {description}
        </p>
      )}
    </div>
  );
}
