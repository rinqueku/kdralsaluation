import { Link } from "@tanstack/react-router";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "outline" | "ghost-light";
const styles: Record<Variant, string> = {
  primary:
    "bg-amber-brand text-[color:var(--amber-foreground)] hover:brightness-95",
  outline:
    "border border-foreground/20 text-foreground hover:bg-foreground hover:text-background",
  "ghost-light":
    "border border-white/25 text-white hover:bg-white hover:text-ink",
};

type Props = {
  variant?: Variant;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
} & (
  | ({ to: ComponentProps<typeof Link>["to"] } & Omit<ComponentProps<typeof Link>, "to">)
  | ({ href: string } & ComponentProps<"a">)
);

export function CTAButton({
  variant = "primary",
  arrow = true,
  children,
  className = "",
  ...rest
}: Props) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-sm transition-all";
  const cls = `${base} ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="h-4 w-4" />}
    </>
  );

  if ("href" in rest) {
    return (
      <a className={cls} {...(rest as ComponentProps<"a">)}>
        {inner}
      </a>
    );
  }
  return (
    <Link className={cls} {...(rest as ComponentProps<typeof Link>)}>
      {inner}
    </Link>
  );
}
