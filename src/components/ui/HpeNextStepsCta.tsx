import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface HpeNextStepsCtaProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function HpeNextStepsCta({
  eyebrow,
  heading,
  subheading,
  description,
  image,
  imageAlt,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: HpeNextStepsCtaProps) {
  return (
    <section className="bg-white border-t border-[#E2E8F0] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <div
              className="relative w-full min-h-[280px] sm:min-h-[340px] overflow-hidden bg-[#F1F5F9]"
              style={{ aspectRatio: "16 / 10" }}
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            {eyebrow && (
              <div className="flex items-center gap-3 mb-4">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#013163]">
                  {eyebrow}
                </span>
              </div>
            )}
            <h2 className="text-[32px] sm:text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-[#0A2540] text-balance">
              {heading}
            </h2>
            {subheading && (
              <p className="mt-3 text-[17px] font-medium text-[#0284C7]">
                {subheading}
              </p>
            )}
            <p className="mt-4 text-[16px] leading-[1.65] text-[#475569] max-w-xl">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={primaryHref}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0A2540] px-7 py-3.5 text-[14.5px] font-medium text-white hover:bg-[#0284C7] transition-colors"
              >
                <span>{primaryLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
              {secondaryLabel && secondaryHref && (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-7 py-3.5 text-[14.5px] font-medium text-[#0A2540] hover:border-[#0A2540] transition-colors"
                >
                  <span>{secondaryLabel}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
