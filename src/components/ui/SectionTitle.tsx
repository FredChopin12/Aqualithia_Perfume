import { FadeIn } from "./FadeIn";

interface SectionTitleProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionTitle({
  label,
  title,
  description,
  align = "center",
  light = false,
}: SectionTitleProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const labelColor = light ? "text-gold" : "text-gold";
  const titleColor = light ? "text-pearl" : "text-navy";
  const descColor = light ? "text-silver" : "text-navy/60";

  return (
    <FadeIn className={`max-w-3xl mb-12 md:mb-16 ${alignClass}`}>
      {label && (
        <p
          className={`text-xs font-medium tracking-[0.3em] uppercase mb-4 ${labelColor}`}
        >
          {label}
        </p>
      )}
      <h2
        className={`font-serif text-3xl md:text-4xl lg:text-5xl font-medium leading-tight mb-5 ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-base md:text-lg leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </FadeIn>
  );
}
