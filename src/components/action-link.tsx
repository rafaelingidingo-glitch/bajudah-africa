import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const buttonBase =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-medium leading-none transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 active:scale-[0.98]";

export const buttonStyles = {
  primary: "bg-gold text-navy hover:bg-gold-soft",
  secondaryDark: "border border-white/30 text-white hover:bg-white/10",
  secondaryLight: "border border-navy/20 text-navy hover:bg-navy hover:text-white",
  navy: "bg-navy text-white hover:bg-teal",
} as const;

export type ButtonVariant = keyof typeof buttonStyles;

export function ActionLink({
  href,
  children,
  variant = "primary",
  className,
  withArrow = true,
}: {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  withArrow?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(buttonBase, buttonStyles[variant], className)}
    >
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
