import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  variant = "dark",
  className,
  priority = false,
}: {
  /** "dark" = white/gold logo for navy surfaces, "light" = navy/gold logo for light surfaces */
  variant?: "light" | "dark";
  className?: string;
  priority?: boolean;
}) {
  const dark = variant === "dark";
  return (
    <Image
      src={dark ? "/brand/logo-dark.png" : "/brand/logo-light.png"}
      alt="BAJUDAH AFRICA"
      width={1311}
      height={337}
      priority={priority}
      className={cn("h-8 w-auto select-none", className)}
    />
  );
}

export function LogoMark({
  variant = "dark",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const dark = variant === "dark";
  return (
    <Image
      src={dark ? "/brand/logo-mark-dark.png" : "/brand/logo-mark-light.png"}
      alt="BAJUDAH AFRICA"
      width={304}
      height={337}
      className={cn("h-9 w-auto select-none", className)}
    />
  );
}
