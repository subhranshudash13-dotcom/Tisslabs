import Image from "next/image";
import { cn } from "@/lib/utils";

interface TisLogoProps {
  /** "color" for light surfaces (#FFFFFF / #F6F9FC), "light" for dark surfaces (#0A2540) */
  variant?: "color" | "light";
  /** Approved lockup format per Brand Guidelines §2 */
  layout?: "horizontal" | "stacked" | "symbol";
  /** Size preset respecting digital minimums (horizontal ≥140px, stacked ≥110px, symbol ≥24px) */
  size?: "sm" | "md" | "lg";
  className?: string;
  priority?: boolean;
}

const ASSETS = {
  horizontal: {
    src: "/images/tislabs-logo-horizontal.png",
    width: 940,
    height: 264,
    sizes: {
      sm: "h-10 w-auto", // 40px tall ≈ 142px wide (≥140px min)
      md: "h-11 w-auto", // 44px tall ≈ 157px wide
      lg: "h-12 w-auto", // 48px tall ≈ 171px wide
    },
  },
  stacked: {
    src: "/images/tislabs-logo-stacked.png",
    width: 2384,
    height: 2183,
    sizes: {
      sm: "w-[112px] h-auto", // ≥110px min
      md: "w-[132px] h-auto",
      lg: "w-[168px] h-auto",
    },
  },
  symbol: {
    src: "/images/tislabs-symbol.png",
    width: 2384,
    height: 1491,
    sizes: {
      sm: "w-7 h-auto", // 28px wide (≥24px min)
      md: "w-10 h-auto",
      lg: "w-14 h-auto",
    },
  },
} as const;

/**
 * Official TIS Labs logo lockup sourced from tislabs.in with transparent alpha.
 * Enforces Brand Guidelines §2 lockup variants, minimum sizes, and dark-surface inversion.
 */
export function TisLogo({
  variant = "color",
  layout = "horizontal",
  size = "sm",
  className,
  priority = false,
}: TisLogoProps) {
  const asset = ASSETS[layout];
  return (
    <span className={cn("inline-flex items-center shrink-0 select-none", className)}>
      <Image
        src={asset.src}
        alt="TIS Labs"
        width={asset.width}
        height={asset.height}
        priority={priority}
        className={cn(
          "object-contain",
          asset.sizes[size],
          variant === "light" && "brightness-0 invert"
        )}
      />
    </span>
  );
}
