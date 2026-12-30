import Image from "next/image";
import { CLIENT_LOGO_SLOTS } from "@/data/homepage";

const PARTNER_LOGOS = [
  {
    id: "hpe",
    name: "HPE",
    src: "/images/partners/hpe.svg",
    width: 140,
    height: 40,
    className: "h-7 sm:h-8 w-auto",
  },
  {
    id: "dell-emc",
    name: "Dell EMC",
    src: "/images/partners/dell.png",
    width: 140,
    height: 48,
    className: "h-10 sm:h-11 w-auto",
  },
  {
    id: "lenovo",
    name: "Lenovo",
    src: "/images/partners/lenovo.svg",
    width: 150,
    height: 44,
    className: "h-8 sm:h-9 w-auto",
  },
  {
    id: "red-hat",
    name: "Red Hat",
    src: "/images/partners/redhat.svg",
    width: 156,
    height: 44,
    className: "h-8 sm:h-9 w-auto",
  },
] as const;

/**
 * Stripe-clean logo-only client mark placeholders (zero names or descriptions).
 */
function ClientPlaceholderMark({ index }: { index: number }) {
  const accentColors = [
    "#013163",
    "#00527A",
    "#1B1C5E",
    "#0284C7",
    "#31337C",
    "#059669",
  ];
  const color = accentColors[(index - 1) % accentColors.length];
  const iconShape = [
    <rect key="r" x="4" y="8" width="18" height="18" rx="4" fill={color} opacity="0.82" />,
    <circle key="c" cx="13" cy="17" r="9" fill="none" stroke={color} strokeWidth="2.8" />,
    <polygon key="p" points="13,7 23,25 3,25" fill={color} opacity="0.8" />,
    <path
      key="d"
      d="M4 21L13 9L22 21"
      fill="none"
      stroke={color}
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
  ];
  return (
    <div
      role="img"
      aria-label={`Client Logo ${String(index).padStart(2, "0")}`}
      className="flex h-12 w-36 shrink-0 items-center justify-center px-3 opacity-75 hover:opacity-100 transition-opacity"
    >
      <svg viewBox="0 0 112 34" className="h-6 w-auto">
        {iconShape[(index - 1) % iconShape.length]}
        <rect
          x="30"
          y="12"
          width={46 + ((index * 9) % 26)}
          height="5"
          rx="2.5"
          fill="#0A2540"
          opacity="0.22"
        />
        <rect
          x="30"
          y="20"
          width={28 + ((index * 7) % 18)}
          height="3.5"
          rx="1.75"
          fill="#475569"
          opacity="0.14"
        />
      </svg>
    </div>
  );
}

export function PartnersAndClients() {
  return (
    <div className="relative bg-white overflow-hidden">
      {/* 3. Technology Partners — official partner logos only, framed cleanly Stripe-style */}
      <section id="partners" className="relative border-y border-[#E2E8F0]">
        <div className="mx-auto max-w-[1280px] border-x border-[#E2E8F0]/70">
          <div className="px-6 md:px-10 pt-8 pb-3 text-center">
            <p className="text-[12px] font-mono font-semibold uppercase tracking-[0.08em] text-[#475569]">
              Built on technology you can trust.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 items-center justify-items-center px-6 md:px-10 pb-10 pt-4 gap-y-8 gap-x-10">
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.id}
                className="flex items-center justify-center transition-transform hover:scale-[1.03]"
              >
                <Image
                  src={partner.src}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.height}
                  unoptimized={partner.src.endsWith(".svg")}
                  className={`object-contain ${partner.className}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Floating Client Logo Bar — open hairline Stripe strip, logos only */}
      <section className="relative border-b border-[#E2E8F0] bg-[#FAFBFD]">
        <div className="mx-auto max-w-[1280px] border-x border-[#E2E8F0]/70 py-8 overflow-hidden">
          <p className="text-center text-[11.5px] font-mono font-semibold uppercase tracking-[0.08em] text-[#64748B] mb-6 px-6">
            Trusted by organizations that demand more from their infrastructure.
          </p>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#FAFBFD] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#FAFBFD] to-transparent z-10" />
            <div className="tis-marquee-track gap-8 px-6">
              {[...CLIENT_LOGO_SLOTS, ...CLIENT_LOGO_SLOTS].map((slot, i) => (
                <ClientPlaceholderMark
                  key={`${slot.id}-${i}`}
                  index={slot.index}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
