import { ArrowRight } from "lucide-react";
import Link, { LinkProps } from "next/link";
import { twMerge } from "tailwind-merge";

type Variant = "primary" | "dark" | "outline-light" | "link";

interface Props {
  href: LinkProps["href"];
  text: string;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}

const base =
  "group inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full px-6 text-base font-medium transition-colors duration-200 ease-out";

const variants: Record<Variant, string> = {
  // Varumärkescyan med mörk text: kontrast ~11:1
  primary: "bg-accent text-primary hover:bg-[#5fe0f3]",
  dark: "bg-primary text-background hover:bg-secondary",
  "outline-light":
    "on-dark border border-background/60 text-background hover:border-background hover:bg-background/10",
  link: "min-h-11 rounded-none px-0 text-primary underline decoration-primary/30 underline-offset-[6px] hover:text-accent-ink hover:decoration-accent-ink",
};

/** En knappstil för hela sajten. */
const Button = ({
  href,
  text,
  variant = "primary",
  arrow = true,
  className,
}: Props) => {
  return (
    <Link href={href} className={twMerge(base, variants[variant], className)}>
      <span>{text}</span>
      {arrow && (
        <ArrowRight
          aria-hidden
          size={18}
          className="shrink-0 transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1"
        />
      )}
    </Link>
  );
};

export default Button;
