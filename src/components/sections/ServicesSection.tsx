"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/homepage";
import { ServicesHeaderCanvas } from "@/components/sections/ServicesHeaderCanvas";

const OVERLAY_IMAGES: Record<string, { src: string; alt: string; sizes: string }> = {
  "hpc-ai": {
    src: "/images/services/hpc-datacenter.webp",
    alt: "High-performance computing data center aisle",
    sizes: "(max-width: 1024px) 100vw, 66vw",
  },
  security: {
    src: "/images/services/security.jpg",
    alt: "Cybersecurity circuit architecture",
    sizes: "(max-width: 1024px) 100vw, 33vw",
  },
  virtualization: {
    src: "/images/services/virtualization.jpg",
    alt: "Global cloud and virtualization network",
    sizes: "(max-width: 1024px) 100vw, 33vw",
  },
  "cloud-native": {
    src: "/images/services/cloud-native.jpg",
    alt: "Modular connected container infrastructure nodes",
    sizes: "(max-width: 1024px) 100vw, 33vw",
  },
  network: {
    src: "/images/services/network-fiber.jpg",
    alt: "High-speed blue fiber optic connectivity strands",
    sizes: "(max-width: 1024px) 100vw, 33vw",
  },
  storage: {
    src: "/images/services/storage.jpg",
    alt: "Enterprise storage server racks and cabling",
    sizes: "(max-width: 1024px) 100vw, 66vw",
  },
  automation: {
    src: "/images/services/automation.jpg",
    alt: "Infrastructure telemetry and observability dashboard",
    sizes: "(max-width: 1024px) 100vw, 33vw",
  },
  database: {
    src: "/images/services/database.jpg",
    alt: "High-density circuit board and data platform hardware",
    sizes: "(max-width: 1024px) 100vw, 33vw",
  },
};

const SPLIT_VERTICAL_IMAGES: Record<string, { src: string; alt: string; sizes: string }> = {
  linux: {
    src: "/images/services/linux.jpg",
    alt: "Linux terminal command prompt",
    sizes: "(max-width: 1024px) 100vw, 33vw",
  },
  "enterprise-apps": {
    src: "/images/services/enterprise-apps.jpg",
    alt: "Modern glass enterprise architecture",
    sizes: "(max-width: 1024px) 100vw, 33vw",
  },
};

/**
 * Clean editorial Services section — strictly provided data only (Image + Title +
 * Description + Learn More →) across varied architectural layouts:
 * - Full-bleed dark overlay cards
 * - 50/50 vertical split cards
 * - 50/50 horizontal split feature card (Enterprise Storage)
 * - Full-width dark showcase banner (Managed Services)
 */
export function ServicesSection() {
  const byId = Object.fromEntries(SERVICES.map((service) => [service.id, service]));

  const renderOverlayCard = (id: string, extraClass = "") => {
    const service = byId[id];
    const img = OVERLAY_IMAGES[id];
    if (!service || !img) return null;

    return (
      <motion.article
        key={service.id}
        id={`service-${service.id}`}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`group relative overflow-hidden rounded-md border border-[#013163]/20 bg-[#0A2540] min-h-[215px] sm:min-h-[230px] flex flex-col justify-end scroll-mt-24 hover:shadow-[0_18px_40px_-14px_rgba(1,49,99,0.34)] transition-shadow duration-500 ${extraClass}`}
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes={img.sizes}
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,37,64,0.18) 0%, rgba(1,49,99,0.56) 46%, rgba(10,37,64,0.94) 100%)",
          }}
        />
        <div className="relative z-10 p-5 sm:p-6 flex flex-col justify-end h-full">
          <div className="max-w-lg">
            <h3 className="text-[19px] sm:text-[21px] font-semibold leading-[1.2] tracking-[-0.015em] text-white">
              {service.title}
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.52] text-slate-200">
              {service.description}
            </p>
            <Link
              href="/services"
              className="mt-3.5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-white hover:text-[#00D4FF] transition-colors"
            >
              Learn More
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
          </div>
        </div>
      </motion.article>
    );
  };

  const renderSplitVerticalCard = (id: string, extraClass = "") => {
    const service = byId[id];
    const img = SPLIT_VERTICAL_IMAGES[id];
    if (!service || !img) return null;

    return (
      <motion.article
        key={service.id}
        id={`service-${service.id}`}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`group flex flex-col overflow-hidden rounded-md border border-[#E2E8F0] bg-white hover:border-[#0284C7]/45 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-14px_rgba(10,37,64,0.12)] transition-all duration-300 scroll-mt-24 ${extraClass}`}
      >
        <div className="relative h-[120px] sm:h-[130px] w-full overflow-hidden bg-[#0A2540]">
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes={img.sizes}
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#013163]/15" />
        </div>
        <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-[17.5px] sm:text-[18.5px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#0A2540]">
              {service.title}
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#475569]">
              {service.description}
            </p>
          </div>
          <Link
            href="/services"
            className="mt-3.5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0284C7] hover:text-[#013163] transition-colors"
          >
            Learn More
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              strokeWidth={1.75}
            />
          </Link>
        </div>
      </motion.article>
    );
  };

  const managedService = byId["managed-services"];

  return (
    <section
      id="services"
      className="relative bg-[#F6F9FC] border-b border-[#E2E8F0] pb-16 sm:pb-20 md:pb-24 overflow-hidden"
    >
      {/* Full-bleed Header Band with Animated Signal Grid */}
      <div className="relative overflow-hidden pt-16 sm:pt-20 pb-10 md:pb-12">
        <ServicesHeaderCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[8%] h-[320px] w-[420px] rounded-full bg-[#00D4FF]/10 blur-[90px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                />
                <span className="text-[13px] font-semibold tracking-[0.04em] text-[#013163]">
                  Services
                </span>
              </div>

              <h2 className="text-[30px] sm:text-[36px] lg:text-[42px] font-medium leading-[1.14] tracking-[-0.03em] text-[#0A2540]">
                Everything you need to build, secure, scale and manage modern
                infrastructure.
              </h2>

              <p className="mt-4 max-w-2xl text-[16px] sm:text-[17px] leading-[1.6] text-[#475569]">
                From high-performance computing and cloud platforms to
                enterprise applications, cybersecurity and managed services, we
                bring together the expertise required to support every layer of
                your IT environment.
              </p>
            </div>

            <Link
              href="/services"
              className="group shrink-0 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-[15px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] hover:shadow-[0_10px_22px_-8px_rgba(1,49,99,0.55)] transition-all self-start lg:self-end"
            >
              <span>Explore All Services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Varied Architectural 11-Card Grid */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Row 1: HPC & AI (2-col overlay) + Security (1-col overlay) */}
          {renderOverlayCard("hpc-ai", "lg:col-span-2")}
          {renderOverlayCard("security")}

          {/* Row 2: Linux (50/50 split) + Virtualization (overlay) + Cloud-Native (overlay) */}
          {renderSplitVerticalCard("linux")}
          {renderOverlayCard("virtualization")}
          {renderOverlayCard("cloud-native")}

          {/* Row 3: Network (1-col overlay) + Enterprise Storage (2-col overlay) */}
          {renderOverlayCard("network")}
          {renderOverlayCard("storage", "md:col-span-2 lg:col-span-2")}

          {/* Row 4: Database (overlay) + Automation (overlay) + Enterprise Apps (50/50 vertical) */}
          {renderOverlayCard("database")}
          {renderOverlayCard("automation")}
          {renderSplitVerticalCard("enterprise-apps")}

          {/* Row 5: Managed Services — Full-Bleed Cinematic Flagship Card */}
          {managedService && (
            <motion.article
              id="service-managed-services"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group md:col-span-2 lg:col-span-3 relative overflow-hidden rounded-md border border-[#013163]/40 bg-[#0A2540] min-h-[220px] sm:min-h-[245px] flex items-center scroll-mt-24 hover:shadow-[0_24px_56px_-18px_rgba(1,49,99,0.5)] transition-shadow duration-500"
            >
              {/* Full-bleed background photography */}
              <Image
                src="/images/services/managed-services.jpg"
                alt="Enterprise infrastructure engineers monitoring systems"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-center sm:object-[65%_center] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Seamless directional Navy gradient scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(100deg, rgba(10,37,64,0.96) 0%, rgba(1,49,99,0.84) 44%, rgba(10,37,64,0.28) 78%, rgba(10,37,64,0.12) 100%)",
                }}
              />

              {/* Subtle cyan atmospheric edge glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 left-12 h-64 w-96 rounded-full bg-[#00D4FF]/12 blur-[90px]"
              />

              {/* Editorial Content — strictly data-provided copy only */}
              <div className="relative z-10 w-full p-6 sm:p-8 lg:p-10">
                <div className="max-w-xl">
                  <h3 className="text-[22px] sm:text-[26px] font-medium leading-[1.18] tracking-[-0.02em] text-white">
                    {managedService.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] sm:text-[15px] leading-[1.58] text-slate-200/95">
                    {managedService.description}
                  </p>
                  <Link
                    href="/services#managed-services"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-5 py-2.5 text-[14px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-white hover:to-white hover:text-[#0A2540] transition-all"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </Link>
                </div>
              </div>
            </motion.article>
          )}
        </div>
      </div>
    </section>
  );
}
