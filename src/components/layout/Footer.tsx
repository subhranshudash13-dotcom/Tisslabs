import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { TisLogo } from "@/components/brand/TisLogo";
import { COMPANY_INFO, FOOTER_COLUMNS } from "@/data/homepage";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{
    label: string;
    href: string;
    emphasize?: boolean;
  }>;
}) {
  return (
    <div>
      <h3 className="font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#00D4FF] mb-4">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className={
                item.emphasize
                  ? "inline-flex items-center gap-1 text-sm font-medium text-white hover:text-[#00D4FF] transition-colors mt-1"
                  : "text-sm text-slate-300/90 hover:text-white transition-colors leading-snug block"
              }
            >
              <span>{item.label}</span>
              {item.emphasize && (
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0A2540] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 pt-16 pb-12">
        {/* Top Row: Official Inverted Horizontal Logo + Standard Boilerplate + CTA */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 border-b border-white/12">
          <div className="max-w-xl space-y-4">
            <TisLogo variant="light" layout="horizontal" size="md" />
            <p className="text-sm text-slate-300/90 leading-relaxed">
              {COMPANY_INFO.boilerplate}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="h-3.5 w-3.5 text-[#00D4FF] shrink-0"
                  strokeWidth={1.75}
                />
                {COMPANY_INFO.headquarters}
              </span>
              <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#00D4FF]">
                {COMPANY_INFO.presence}
              </span>
            </div>
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-slate-400">
              {COMPANY_INFO.promise} · {COMPANY_INFO.tagline}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact-us#contact-form"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-6 py-3 text-sm font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] transition-all"
            >
              <span>Book a Consultation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>
        </div>

        {/* Main Columns Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-12 py-14">
          <FooterColumn title="Company" links={FOOTER_COLUMNS.company} />
          <FooterColumn title="Services" links={FOOTER_COLUMNS.services} />
          <FooterColumn title="Industries" links={FOOTER_COLUMNS.industries} />
          <FooterColumn title="Resources" links={FOOTER_COLUMNS.resources} />
          <FooterColumn title="Get Started" links={FOOTER_COLUMNS.getStarted} />
          <FooterColumn title="Customer Support" links={FOOTER_COLUMNS.support} />
        </div>

        {/* Bottom Legal & Approved Social Row (§8: LinkedIn, X, YouTube) */}
        <div className="pt-8 border-t border-white/12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <span>
              © 2026 {COMPANY_INFO.legalName} ({COMPANY_INFO.domain}). All rights reserved.
            </span>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-slate-400 mr-2">
              Connect
            </span>
            {COMPANY_INFO.socialChannels.map((channel) => (
              <Link
                key={channel}
                href={
                  channel === "LinkedIn"
                    ? "https://www.linkedin.com/company/tislabs/"
                    : "/contact-us"
                }
                target={channel === "LinkedIn" ? "_blank" : undefined}
                rel={channel === "LinkedIn" ? "noopener noreferrer" : undefined}
                className="rounded-full border border-white/15 px-3.5 py-1 text-xs text-slate-300 hover:border-[#00D4FF]/60 hover:text-white transition-colors"
              >
                {channel}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
