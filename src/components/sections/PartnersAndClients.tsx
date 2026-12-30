import Image from "next/image";
import { CLIENT_LOGOS } from "@/data/homepage";

export function PartnersAndClients() {
  return (
    <section className="relative bg-white border-y border-[#94A3B8]/60 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-5 md:py-6">
        <p className="text-center font-sans text-[12px] font-bold uppercase tracking-[0.08em] text-[#013163] mb-4">
          Trusted by mission-critical enterprises &amp; research leaders
        </p>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="tis-marquee-track items-center gap-12 sm:gap-16 px-4">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, i) => (
              <div
                key={`${client.id}-${i}`}
                className="flex h-11 sm:h-12 shrink-0 items-center justify-center transition-transform hover:scale-[1.06]"
                title={client.name}
              >
                <Image
                  src={client.src}
                  alt={client.name}
                  width={client.width}
                  height={client.height}
                  loading="lazy"
                  className="h-9 sm:h-10 w-auto max-w-[130px] object-contain mix-blend-multiply"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
