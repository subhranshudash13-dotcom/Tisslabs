import Image from "next/image";
import { CLIENT_LOGOS } from "@/data/homepage";

function LogoStrip({ copyKey }: { copyKey: string }) {
  return (
    <div
      className="flex shrink-0 items-center gap-12 sm:gap-16 pr-12 sm:pr-16"
      aria-hidden={copyKey === "b"}
    >
      {CLIENT_LOGOS.map((client) => (
        <div
          key={`${copyKey}-${client.id}`}
          className="flex h-9 sm:h-10 shrink-0 items-center justify-center transition-transform hover:scale-[1.06]"
          title={client.name}
        >
          <Image
            src={client.src}
            alt={copyKey === "a" ? client.name : ""}
            width={client.width}
            height={client.height}
            unoptimized={client.src.endsWith(".svg")}
            className="h-7 sm:h-8 w-auto max-w-[120px] object-contain mix-blend-multiply"
          />
        </div>
      ))}
    </div>
  );
}

/**
 * Seamless infinite horizontal logo marquee:
 * Two geometrically identical strips (each carrying trailing gap padding equal
 * to the inter-item gap) mean translateX(-50%) resets with zero jump or blank space.
 */
export function PartnersAndClients() {
  return (
    <section className="relative bg-white/55 backdrop-blur-[2px] border-b border-[#94A3B8]/50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-3.5 md:py-4">
        <p className="text-center font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[#013163] mb-2.5 drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]">
          Trusted by mission-critical enterprises &amp; research leaders
        </p>

        {/* CSS alpha mask fades logos cleanly without hiding the silk plume behind opaque white */}
        <div
          className="relative overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent 0%, black 7%, black 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, black 7%, black 90%, transparent 100%)",
          }}
        >
          <div className="tis-marquee-track items-center">
            <LogoStrip copyKey="a" />
            <LogoStrip copyKey="b" />
          </div>
        </div>
      </div>
    </section>
  );
}
