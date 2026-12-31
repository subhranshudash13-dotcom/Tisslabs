"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  AppWindow,
  ArrowRight,
  Boxes,
  Cloud,
  Database,
  HardDrive,
  Layers,
  Network,
  Server,
  Settings2,
  ShieldCheck,
  Terminal,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "Linux & Enterprise Systems": Terminal,
  "Enterprise Operating Systems": Server,
  "Virtualisation & Private Cloud": Layers,
  "Cloud Infrastructure": Cloud,
  "Cloud-Native Infrastructure": Boxes,
  "Cloud-Native Platforms": Boxes,
  "HPC & Parallel Storage": HardDrive,
  "HPC & Storage": HardDrive,
  "Infrastructure Automation": Workflow,
  "Databases & Data Platforms": Database,
  "Enterprise Databases": Database,
  "Enterprise Applications": AppWindow,
  Networking: Network,
  "Enterprise Networking": Network,
  "Monitoring & Observability": Activity,
  "Backup & Recovery": ShieldCheck,
  "Business Continuity": ShieldCheck,
  "Infrastructure Management": Settings2,
};
import {
  CLIENT_GROUPS,
  ENTERPRISE_STACK,
  OPEN_SOURCE_STACK,
  TECHNOLOGY_PARTNERS_LIST,
} from "@/data/ecosystem";
import { EcosystemMeshCanvas } from "@/components/ecosystem/EcosystemMeshCanvas";
import { ClientTreeShowcase } from "@/components/ecosystem/ClientTreeShowcase";
import { cn } from "@/lib/utils";

function SectionLabel({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 mb-3">
      <span
        aria-hidden="true"
        className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
      />
      <span
        className={cn(
          "font-display text-[13px] font-semibold tracking-[0.02em]",
          dark ? "text-[#00D4FF]" : "text-[#0284C7]"
        )}
      >
        {label}
      </span>
    </div>
  );
}

export function EcosystemPageContent() {
  const [stackTab, setStackTab] = useState<"opensource" | "enterprise">("opensource");
  const [clientTab, setClientTab] = useState(CLIENT_GROUPS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const activeStack = stackTab === "opensource" ? OPEN_SOURCE_STACK : ENTERPRISE_STACK;
  const activeClientGroup =
    CLIENT_GROUPS.find((g) => g.id === clientTab) ?? CLIENT_GROUPS[0];

  return (
    <div className="relative bg-white/95 overflow-x-clip">
      {/* MANDATORY FULL-SCREEN LIVING ECOSYSTEM BACKGROUND ANIMATION */}
      <EcosystemMeshCanvas />

      {/* 1. HERO — Stripe Startups-inspired dark sculpted optical glass backdrop */}
      <section className="relative z-10 mt-16 overflow-hidden bg-[#040D19] text-white border-b border-white/10 min-h-[calc(100svh-4rem)] lg:max-h-[680px] flex items-center">
        {/* Full-bleed sculpted optical glass ribbons with subtle living motion */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1.02, 1.06, 1.02], y: [0, -8, 0] }
          }
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/images/ecosystem/hero-optical-ribbons.jpg"
            alt="Sculpted translucent blue and cyan optical glass ribbons representing TIS Labs technology ecosystem"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right"
          />
        </motion.div>

        {/* Left readability scrim + subtle top/bottom edge blend */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(4, 13, 25, 0.90) 0%, rgba(4, 13, 25, 0.68) 40%, rgba(4, 13, 25, 0.14) 72%, rgba(4, 13, 25, 0.24) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040D19]/55 via-transparent to-[#040D19]/25"
        />

        {/* Soft luminous drifting cyan ambient bloom */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.22, 0.44, 0.22], scale: [1, 1.08, 1] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-[12%] top-[18%] h-[300px] w-[360px] rounded-full bg-[#00D4FF]/18 blur-3xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20">
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[660px]"
          >
            <SectionLabel label="Our Ecosystem" dark />
            <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-white text-balance">
              Built on strong partnerships. Powered by the right technology.
            </h1>
            <p className="mt-6 max-w-[56ch] font-sans text-[16.5px] sm:text-[18px] leading-[1.62] text-slate-200/92">
              At TIS Labs, we bring together global technology providers,
              enterprise platforms, open-source solutions and engineering
              expertise to build reliable, scalable and future-ready IT
              infrastructure for organisations across industries.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="#partner-cta"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.45)] hover:bg-[#E0F2FE] transition-all"
              >
                <span>Become a Partner</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </Link>
              <Link
                href="#technology-stack"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.08] backdrop-blur-md px-6 py-3 font-sans text-[14.5px] font-medium text-white hover:bg-white/[0.16] transition-colors"
              >
                Explore Our Technology Stack
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. AN ECOSYSTEM BUILT AROUND YOUR REQUIREMENTS */}
      <section className="relative z-10 border-b border-[#E2E8F0]/80 bg-white/75 backdrop-blur-[3px] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-4"
            >
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
                An Ecosystem Built Around Your Requirements
              </h2>
              <p className="text-[15.5px] sm:text-[16px] leading-[1.65] text-[#475569]">
                Technology is constantly evolving, and no single platform can
                address every infrastructure requirement. At TIS Labs, we work
                with leading technology providers and a diverse range of
                open-source and enterprise technologies to deliver solutions
                aligned with our clients&apos; technical and business objectives.
              </p>
              <p className="text-[15.5px] sm:text-[16px] leading-[1.65] text-[#334155]">
                From enterprise computing and private cloud to high-performance
                computing, cybersecurity, storage and automation, our ecosystem
                allows us to design infrastructure around specific workloads
                rather than limiting organisations to a single technology stack.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-[0_20px_50px_-20px_rgba(1,49,99,0.2)] bg-[#0A2540]"
            >
              <Image
                src="/images/ecosystem/intro-architecture.jpg"
                alt="Technology strategy collaboration"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover object-center"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. OUR TECHNOLOGY PARTNERS */}
      <section
        id="partners"
        className="relative z-10 border-b border-[#E2E8F0]/80 bg-[#F6F9FC]/70 backdrop-blur-[3px] py-14 sm:py-16 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <SectionLabel label="Our Technology Partners" />
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
              Our Technology Partners
            </h2>
            <p className="mt-3 text-[15.5px] sm:text-[16px] leading-[1.6] text-[#475569]">
              We collaborate with leading technology companies to bring together
              enterprise-grade infrastructure, open-source innovation and
              specialised engineering capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TECHNOLOGY_PARTNERS_LIST.map((partner, idx) => (
              <motion.article
                key={partner.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
                className={cn(
                  "group rounded-2xl border border-[#E2E8F0] bg-white/90 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between hover:border-[#0284C7]/50 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(1,49,99,0.14)] transition-all",
                  partner.id === "datasafeguard" && "md:col-span-2 lg:col-span-2 bg-gradient-to-br from-white/95 to-[#F6F9FC]/95"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 min-h-[44px] mb-5">
                    {partner.logoSrc ? (
                      <Image
                        src={partner.logoSrc}
                        alt={partner.name}
                        width={partner.logoWidth!}
                        height={partner.logoHeight!}
                        unoptimized={partner.logoSrc.endsWith(".svg")}
                        className={`object-contain ${partner.logoClass}`}
                      />
                    ) : (
                      <div className="inline-flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#013163] to-[#0284C7] text-white shadow-sm">
                          <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                        <span className="font-display text-[21px] font-bold tracking-[-0.02em] text-[#013163]">
                          DataSafeguard
                        </span>
                      </div>
                    )}
                    {partner.badge && (
                      <span className="rounded-full border border-[#0284C7]/25 bg-[#0284C7]/10 px-3 py-1 text-[12px] font-semibold text-[#013163]">
                        {partner.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-[19px] font-bold tracking-[-0.015em] text-[#0A2540]">
                    {partner.name}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569]">
                    {partner.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR TECHNOLOGY STACK — Compact Single-Fold Interactive Matrix */}
      <section
        id="technology-stack"
        className="relative z-10 border-b border-[#E2E8F0]/80 bg-white/75 backdrop-blur-[3px] py-9 sm:py-10 lg:min-h-[calc(100svh-4rem)] lg:max-h-[720px] flex items-center scroll-mt-16"
      >
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
            <div className="max-w-2xl">
              <SectionLabel label="Our Technology Stack" />
              <h2 className="font-display text-[26px] sm:text-[32px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0A2540]">
                Our Technology Stack
              </h2>
              <p className="mt-2 text-[14px] sm:text-[14.5px] leading-[1.5] text-[#475569]">
                {stackTab === "opensource"
                  ? "Open-source technologies provide flexibility, interoperability and greater control over IT infrastructure. They allow organisations to customize their environments, reduce vendor dependency and build solutions aligned with specific workload requirements."
                  : "Enterprise technologies provide additional capabilities for organisations that require commercial support, specialised features, vendor-backed platforms and integration with existing enterprise environments."}
              </p>
            </div>

            {/* Smooth Segmented Toggle */}
            <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F6F9FC]/95 p-1 shrink-0 self-start lg:self-end shadow-[inset_0_1px_2px_rgba(10,37,64,0.04)]">
              {[
                { id: "opensource" as const, label: "Open-Source Technologies" },
                { id: "enterprise" as const, label: "Enterprise & Commercial" },
              ].map((tab) => {
                const isActive = stackTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStackTab(tab.id)}
                    className={cn(
                      "relative px-4 py-2 text-[13px] font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap",
                      isActive ? "text-white" : "text-[#475569] hover:text-[#013163]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="ecosystem-stack-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] shadow-[0_4px_12px_-4px_rgba(1,49,99,0.5)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sleek Hairline-Divided Architectural Matrix (zero empty card gaps) */}
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white/90 backdrop-blur-md shadow-[0_20px_50px_-24px_rgba(1,49,99,0.16)]">
            <div
              aria-hidden="true"
              className="h-[2.5px] w-full bg-gradient-to-r from-[#013163] via-[#0284C7] to-[#00D4FF]"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={stackTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="divide-y divide-[#E2E8F0]/85"
              >
                {activeStack.map((cat) => {
                  const Icon = CATEGORY_ICONS[cat.title] ?? Layers;
                  return (
                    <div
                      key={cat.title}
                      className="group relative grid grid-cols-1 md:grid-cols-12 items-center gap-2.5 md:gap-4 px-4 sm:px-6 py-2.5 hover:bg-gradient-to-r hover:from-[#F6F9FC] hover:to-white transition-colors"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 top-0 bottom-0 w-[2.5px] bg-gradient-to-b from-[#013163] to-[#00D4FF] opacity-0 group-hover:opacity-100 transition-opacity"
                      />

                      <div className="md:col-span-4 lg:col-span-3 flex items-center gap-3 min-w-0">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F6F9FC] text-[#013163] group-hover:border-[#0284C7]/35 group-hover:bg-gradient-to-br group-hover:from-[#013163] group-hover:to-[#0284C7] group-hover:text-white transition-all">
                          <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </span>
                        <h3 className="font-display text-[13.5px] sm:text-[14px] font-semibold tracking-[-0.01em] text-[#0A2540] leading-snug">
                          {cat.title}
                        </h3>
                      </div>

                      <div className="md:col-span-8 lg:col-span-9 flex flex-wrap items-center gap-1.5 pl-10 md:pl-0">
                        {cat.items.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-[12.5px] font-medium text-[#334155] group-hover:border-[#CBD5E1] hover:!border-[#0284C7]/60 hover:!bg-[#0284C7]/[0.06] hover:!text-[#013163] transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            <div className="border-t border-[#E2E8F0]/85 bg-[#F6F9FC]/80 px-4 sm:px-6 py-2.5">
              <p className="text-[12.5px] sm:text-[13px] leading-[1.45] text-[#475569]">
                Technology selection depends on workload requirements, existing
                infrastructure, support expectations and business priorities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRUSTED BY ORGANISATIONS ACROSS SECTORS — Floating Logo Branch Tree */}
      <section
        id="clients"
        className="relative z-10 border-b border-[#E2E8F0]/80 bg-[#F6F9FC]/70 backdrop-blur-[3px] py-9 sm:py-10 lg:min-h-[calc(100svh-4rem)] lg:max-h-[730px] flex items-center scroll-mt-16"
      >
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
            <div className="max-w-2xl">
              <SectionLabel label="Our Clients" />
              <h2 className="font-display text-[26px] sm:text-[32px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0A2540]">
                Trusted by Organisations Across Sectors
              </h2>
              <p className="mt-2 text-[14px] sm:text-[14.5px] leading-[1.5] text-[#475569]">
                {activeClientGroup.description}
                {activeClientGroup.note ? ` ${activeClientGroup.note}` : ""}
              </p>
            </div>

            {/* 4-Sector Pill Switcher */}
            <div className="flex flex-wrap gap-1.5 shrink-0 lg:justify-end">
              {CLIENT_GROUPS.map((group) => {
                const isActive = group.id === clientTab;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setClientTab(group.id)}
                    className={cn(
                      "rounded-lg border px-3.5 py-2 text-[12.5px] sm:text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap",
                      isActive
                        ? "bg-gradient-to-r from-[#013163] to-[#0284C7] border-transparent text-white shadow-[0_4px_12px_-4px_rgba(1,49,99,0.45)]"
                        : "bg-white/90 border-[#E2E8F0] text-[#334155] hover:border-[#0284C7]/50 hover:text-[#013163]"
                    )}
                  >
                    {group.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <ClientTreeShowcase group={activeClientGroup} />
        </div>
      </section>

      {/* 6. TECHNOLOGY WITHOUT UNNECESSARY LIMITATIONS */}
      <section className="relative z-10 border-b border-[#E2E8F0]/80 bg-white/75 backdrop-blur-[3px] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-[0_20px_50px_-20px_rgba(1,49,99,0.2)] bg-[#0A2540] order-2 lg:order-1"
            >
              <Image
                src="/images/ecosystem/tech-freedom.jpg"
                alt="Engineers building flexible open-source and enterprise systems"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover object-center"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-4 order-1 lg:order-2"
            >
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0A2540]">
                Technology Without Unnecessary Limitations
              </h2>
              <p className="font-display text-[18px] font-semibold text-[#013163]">
                We believe the right technology is the one that best addresses
                the requirement.
              </p>
              <p className="text-[15.5px] sm:text-[16px] leading-[1.65] text-[#475569]">
                Our approach combines the flexibility of open-source
                technologies with the capabilities of enterprise platforms. This
                allows us to build environments that integrate with existing
                systems, support demanding workloads and remain scalable as
                business requirements evolve.
              </p>
              <p className="text-[15.5px] sm:text-[16px] leading-[1.65] text-[#334155]">
                From modernising legacy infrastructure to deploying new
                computing environments, we focus on interoperability,
                operational efficiency, performance and long-term
                maintainability.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. PARTNER WITH TIS LABS (CTA) */}
      <section
        id="partner-cta"
        className="relative z-10 overflow-hidden bg-[#040D19] text-white min-h-[420px] sm:min-h-[460px] flex items-center scroll-mt-16"
      >
        {/* Full-bleed twilight architectural boardroom backdrop with subtle Ken Burns breath */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion ? undefined : { scale: [1.02, 1.06, 1.02] }
          }
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/images/ecosystem/partner-cta-architecture.jpg"
            alt="Illuminated glass executive conference tower at twilight overlooking city skyline"
            fill
            sizes="100vw"
            className="object-cover object-right"
          />
        </motion.div>

        {/* Directional sapphire vignette preserving crisp left contrast & glowing glass boardroom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(4,13,25,0.92) 0%, rgba(4,19,38,0.74) 44%, rgba(4,19,38,0.18) 76%, rgba(4,13,25,0.42) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040D19]/55 via-transparent to-[#040D19]/30"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#0284C7] to-[#00D4FF]"
                />
                <span className="font-sans text-[12.5px] font-semibold tracking-[0.04em] text-[#00D4FF]">
                  Our Ecosystem
                </span>
              </div>

              <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[50px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Partner With TIS Labs
              </h2>
              <p className="mt-5 max-w-[54ch] font-sans text-[15.5px] sm:text-[17px] leading-[1.62] text-slate-200/92">
                We are open to working with technology providers, OEMs, solution
                providers and organisations looking to collaborate on
                infrastructure and technology initiatives.
              </p>
              <p className="mt-3 max-w-[54ch] font-sans text-[15px] sm:text-[15.5px] leading-[1.6] text-slate-300/90">
                If you are interested in building solutions together or exploring
                a business partnership with TIS Labs, we would be happy to
                connect.
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 lg:flex lg:justify-end"
            >
              <div className="relative w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/18 bg-[#041326]/58 backdrop-blur-xl p-6 sm:p-7 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.72)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#00D4FF] to-transparent"
                />

                <div className="flex flex-col gap-3">
                  <Link
                    href="/contact-us#contact-form"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-sans text-[14.5px] font-semibold text-[#040D19] shadow-[0_14px_30px_-14px_rgba(0,212,255,0.45)] hover:bg-[#E0F2FE] transition-all"
                  >
                    <span>Become a Partner</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </Link>
                  <Link
                    href="/contact-us"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.08] px-6 py-3.5 font-sans text-[14.5px] font-medium text-white hover:bg-white/[0.16] transition-all"
                  >
                    <span>Contact Us</span>
                    <ArrowRight
                      className="h-4 w-4 opacity-80 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={1.9}
                    />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
