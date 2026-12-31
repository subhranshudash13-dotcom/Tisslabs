import Link from "next/link";
import Image from "next/image";
import { ArrowRight, type LucideIcon } from "lucide-react";

export interface EcosystemCapabilityItem {
  index: string;
  label: string;
  icon: LucideIcon;
}

interface EcosystemCapabilitiesBandProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items: readonly EcosystemCapabilityItem[];
  showLogos?: boolean;
  logos?: readonly { name: string; src: string }[];
}

export function EcosystemCapabilitiesBand({
  eyebrow = "Technology Ecosystem",
  title,
  lead,
  description,
  ctaLabel = "Explore Our Ecosystem",
  ctaHref = "/ecosystem",
  items,
  showLogos = true,
  logos = [],
}: EcosystemCapabilitiesBandProps) {
  return (
    <section className="relative overflow-hidden bg-[#061527] text-white border-y border-white/10 py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 tis-grid-overlay opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_85%_15%,rgba(0,212,255,0.09)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
              />
              <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#00D4FF]">
                {eyebrow}
              </span>
            </div>

            <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.09] tracking-[-0.03em] text-white text-balance">
              {title}
            </h2>
            {lead && (
              <p className="mt-3.5 text-[16.5px] font-medium text-[#7DD3FC]">
                {lead}
              </p>
            )}
            {description && (
              <p className="mt-4 text-[15.5px] leading-[1.66] text-slate-300 max-w-md">
                {description}
              </p>
            )}

            <div className="mt-8">
              <Link
                href={ctaHref}
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-[14px] font-medium text-[#0A2540] hover:bg-[#00D4FF] hover:text-[#040D19] transition-colors"
              >
                <span>{ctaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.85}
                />
              </Link>
            </div>
          </div>

          {/* Right: Crisp, Evenly Aligned Boxless Capability List */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
              {items.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.index}
                    className="group min-h-[76px] py-5 border-t border-white/15 flex items-center gap-4 hover:border-t-[#00D4FF]/70 transition-colors"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#00D4FF] shrink-0 w-6">
                      {cap.index}
                    </span>
                    <span className="flex-1 text-[15px] font-medium text-slate-100 group-hover:text-white transition-colors leading-[1.4]">
                      {cap.label}
                    </span>
                    <Icon
                      className="h-4 w-4 text-slate-400 group-hover:text-[#00D4FF] shrink-0 transition-colors"
                      strokeWidth={1.75}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean Unified White Logo Bar — No Floating Sticker Pills */}
        {showLogos && logos.length > 0 && (
          <div className="mt-16 rounded-sm bg-white px-6 sm:px-10 py-6 flex flex-wrap items-center justify-around gap-x-10 gap-y-6 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)]">
            {logos.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center justify-center h-9 min-w-[88px]"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={120}
                  height={32}
                  unoptimized
                  className="h-6 sm:h-7 w-auto max-w-[116px] object-contain opacity-90 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
