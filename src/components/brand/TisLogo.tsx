import Image from "next/image";
import { cn } from "@/lib/utils";

interface TisLogoProps {
  /** "color" for light surfaces (#FFFFFF / #F6F9FC), "light" for dark surfaces (#0A2540) */
  variant?: "color" | "light";
  /** Visual height preset aligned to brand guidelines */
  size?: "sm" | "md" | "lg";
  className?: string;
  priority?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<TisLogoProps["size"]>, string> = {
  sm: "h-9 w-auto",
  md: "h-11 w-auto",
  lg: "h-16 w-auto",
};

/**
 * Official TIS Labs logo lockup sourced from tislabs.in.
 * Preserves aspect ratio and applies approved monochrome inversion on dark surfaces.
 */
export function TisLogo({
  variant = "color",
  size = "md",
  className,
  priority = false,
}: TisLogoProps) {
  return (
    <span className={cn("inline-flex items-center shrink-0 select-none", className)}>
      <Image
        src="/images/tislabs-logo.webp"
        alt="TIS Labs"
        width={1200}
        height={1120}
        priority={priority}
        className={cn(
          "object-contain",
          SIZE_CLASSES[size],
          variant === "light" && "brightness-0 invert",
          variant === "color" && "mix-blend-multiply"
        )}
      />
    </span>
  );
}
