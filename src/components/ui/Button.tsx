import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost" | "skyland" | "woodland" | "dreamland";

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md" | "lg";
  target?: string;
  disabled?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gold text-navy hover:bg-gold-light shadow-lg hover:shadow-xl hover:shadow-gold/20",
  secondary:
    "bg-transparent border-2 border-gold text-gold hover:bg-gold hover:text-navy",
  ghost:
    "bg-transparent text-pearl hover:text-gold border border-transparent hover:border-gold/30",
  skyland:
    "bg-gradient-to-r from-skyland-primary to-skyland-secondary text-navy hover:opacity-90 shadow-lg hover:shadow-skyland-primary/30",
  woodland:
    "bg-gradient-to-r from-woodland-primary to-woodland-accent text-pearl hover:opacity-90 shadow-lg hover:shadow-woodland-primary/30",
  dreamland:
    "bg-gradient-to-r from-dreamland-accent to-dreamland-primary text-navy hover:opacity-90 shadow-lg hover:shadow-dreamland-accent/30",
};

const sizeStyles: Record<string, string> = {
  sm: "px-5 py-2 text-sm",
  md: "px-7 py-3 text-sm",
  lg: "px-9 py-4 text-base",
};

export function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  size = "md",
  target,
  disabled = false,
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium tracking-wide rounded-full transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const classes = `${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} target={target}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes} disabled={disabled}>
      {children}
    </button>
  );
}
