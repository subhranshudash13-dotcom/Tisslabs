"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  PanelLeft,
  Search,
  X,
} from "lucide-react";
import { TisLogo } from "@/components/brand/TisLogo";
import { AnimatedNavbarLogo } from "@/components/brand/AnimatedNavbarLogo";
import { ServiceIcon } from "@/components/ui/domain-icon";
import {
  HOMEPAGE_INDUSTRIES,
  RECENT_RESOURCES,
  SERVICES,
} from "@/data/homepage";
import { cn } from "@/lib/utils";

type DrawerPanel = "services" | "solutions" | "security" | "support" | null;

const SERVICE_ROUTES: Record<string, string> = {
  security: "/services/security",
  linux: "/services/linux-enterprise-systems",
  virtualization: "/services/virtualization-cloud",
  "cloud-native": "/services/cloud-native-containers",
  "hpc-ai": "/services/hpc-ai-infrastructure",
  storage: "/services/enterprise-storage",
  network: "/services/network-connectivity",
  database: "/services/database-data-platforms",
  automation: "/services/automation-observability",
  "enterprise-apps": "/services/enterprise-applications",
  "managed-services": "/services/managed-services",
};

const INDUSTRY_ROUTES: Record<string, string> = {
  "research-academia": "/industries/research-education",
  "government-public-sector": "/industries/government-public-sector",
  "enterprise-technology": "/industries/technology-it-telecom",
  manufacturing: "/industries/manufacturing",
  "banking-financial-services": "/industries#banking-financial-services",
  "healthcare-life-sciences": "/industries/healthcare-life-sciences",
};

const SOLUTIONS_MENU = [
  {
    title: "Connected Infrastructure Ecosystem",
    desc: "How all 11 domains unify into one resilient architecture",
    href: "/ecosystem",
  },
  {
    title: "5-Stage Delivery Model",
    desc: "Understand, Architect, Build, Manage and Optimize",
    href: "/#delivery-model",
  },
  {
    title: "HPC & AI Infrastructure",
    desc: "1,300-node, 11 PF mission-critical computing",
    href: "/#success-story",
  },
  {
    title: "Industries",
    desc: "Government, BFSI, Manufacturing, Research, Healthcare, Energy & Defence",
    href: "/industries",
  },
];

const SECURITY_MENU = [
  {
    title: "Security Assessments & VAPT",
    desc: "Comprehensive vulnerability testing and remediation",
    href: "/services/security",
  },
  {
    title: "Infrastructure Hardening",
    desc: "Linux, cloud and network baseline security controls",
    href: "/services/security",
  },
  {
    title: "Zero-Trust & Compliance",
    desc: "Identity controls, segmentation and audit readiness",
    href: "/services/security",
  },
  {
    title: "Proactive Security Operations",
    desc: "Continuous monitoring and incident response",
    href: "/services/managed-services",
  },
];

const SUPPORT_MENU = [
  {
    title: "Customer Support",
    desc: "Dedicated 24×7 enterprise support desk",
    href: "/customer-support",
  },
  {
    title: "Submit a Support Ticket",
    desc: "Log incidents or technical service requests",
    href: "/customer-support#support-request",
  },
  {
    title: "Support Escalation",
    desc: "Priority escalation matrix and SLA guidance",
    href: "/customer-support#support-services",
  },
  {
    title: "Knowledge Base",
    desc: "Technical guides, insights and FAQs",
    href: "/resources?tab=guides",
  },
  {
    title: "Customer Login",
    desc: "Access your managed services portal",
    href: "/customer-support",
  },
];

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activePanel, setActivePanel] = useState<DrawerPanel>(null);
  const [searchFocused, setSearchFocused] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setActivePanel(null);
        setSearchFocused(false);
        searchInputRef.current?.blur();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchFocused(true);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        services: SERVICES.slice(0, 4),
        industries: HOMEPAGE_INDUSTRIES.slice(0, 2),
        resources: RECENT_RESOURCES.slice(0, 2),
      };
    }
    return {
      services: SERVICES.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.tag.toLowerCase().includes(q)
      ),
      industries: HOMEPAGE_INDUSTRIES.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q)
      ),
      resources: RECENT_RESOURCES.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q)
      ),
    };
  }, [query]);

  const closeDrawer = () => {
    setDrawerOpen(false);
    setActivePanel(null);
  };

  return (
    <>
      {/* Brand-Aligned Translucent White Sticky Top Bar (§5) */}
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-40 h-16 transition-colors duration-200 bg-white/85 backdrop-blur-md",
          scrolled
            ? "border-b border-[#E2E8F0] shadow-[0_1px_12px_-4px_rgba(10,37,64,0.08)]"
            : "border-b border-[#E2E8F0]/70"
        )}
      >
        <div className="mx-auto h-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12 flex items-center justify-between gap-2.5 sm:gap-4">
          {/* Left cluster: Drawer toggle + Horizontal Logo + Search bar */}
          <div className="flex items-center gap-3 sm:gap-5 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => {
                setActivePanel(null);
                setDrawerOpen(true);
              }}
              aria-label="Open TIS Labs menu"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#0A2540] hover:text-[#013163] hover:bg-[#F6F9FC] transition-colors cursor-pointer"
            >
              <PanelLeft className="h-[19px] w-[19px]" strokeWidth={1.75} />
            </button>

            <Link
              href="/"
              aria-label="TIS Labs Home"
              className="flex items-center shrink-0"
            >
              <AnimatedNavbarLogo />
            </Link>

            {/* Inline Search Bar */}
            <div
              ref={searchWrapRef}
              className="relative flex-1 max-w-[320px] hidden sm:block ml-1"
            >
              <div
                className={cn(
                  "flex items-center gap-2.5 h-9 rounded-lg border-[1.5px] px-3 transition-colors",
                  searchFocused
                    ? "border-[#0284C7] bg-white ring-2 ring-[#0284C7]/20"
                    : "border-[#94A3B8] bg-[#F6F9FC] hover:border-[#013163]/70"
                )}
              >
                <Search
                  className="h-4 w-4 text-[#475569] shrink-0"
                  strokeWidth={1.75}
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search services, industries..."
                  aria-label="Search TIS Labs"
                  className="w-full bg-transparent text-[13.5px] text-[#0A2540] placeholder:text-[#475569]/75 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="text-[#475569] hover:text-[#0A2540] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                )}
              </div>

              {/* Quiet Search Dropdown */}
              <AnimatePresence>
                {searchFocused && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-[calc(100%+8px)] left-0 right-0 min-w-[340px] rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_20px_50px_-12px_rgba(10,37,64,0.2)] p-3 max-h-[65vh] overflow-y-auto"
                  >
                    {searchResults.services.length > 0 && (
                      <div className="mb-2">
                        <p className="px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-[0.08em] text-[#475569]">
                          Services
                        </p>
                        {searchResults.services.map((s) => (
                          <Link
                            key={s.id}
                            href={SERVICE_ROUTES[s.id] ?? "/services"}
                            onClick={() => setSearchFocused(false)}
                            className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px] text-[#0A2540] hover:bg-[#F6F9FC] transition-colors"
                          >
                            <ServiceIcon
                              name={s.icon}
                              className="h-4 w-4 text-[#0284C7] shrink-0"
                            />
                            <span className="truncate">{s.title}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                    {searchResults.industries.length > 0 && (
                      <div className="mb-2">
                        <p className="px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-[0.08em] text-[#475569]">
                          Industries
                        </p>
                        {searchResults.industries.map((i) => (
                          <Link
                            key={i.id}
                            href={INDUSTRY_ROUTES[i.id] ?? "/industries"}
                            onClick={() => setSearchFocused(false)}
                            className="block rounded-lg px-2.5 py-1.5 text-[13.5px] text-[#334155] hover:bg-[#F6F9FC] hover:text-[#0A2540] transition-colors"
                          >
                            {i.title}
                          </Link>
                        ))}
                      </div>
                    )}
                    {searchResults.resources.length > 0 && (
                      <div>
                        <p className="px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-[0.08em] text-[#475569]">
                          Resources
                        </p>
                        {searchResults.resources.map((r) => (
                          <Link
                            key={r.id}
                            href={r.href}
                            onClick={() => setSearchFocused(false)}
                            className="block rounded-lg px-2.5 py-1.5 text-[13px] text-[#334155] hover:bg-[#F6F9FC] hover:text-[#0A2540] transition-colors truncate"
                          >
                            {r.title}
                          </Link>
                        ))}
                      </div>
                    )}
                    {searchResults.services.length === 0 &&
                      searchResults.industries.length === 0 &&
                      searchResults.resources.length === 0 && (
                        <p className="py-5 text-center text-xs text-[#475569]">
                          No results for &ldquo;{query}&rdquo;
                        </p>
                      )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right cluster: Modernized Contact Us + Book a Consultation */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/contact-us"
              className="hidden md:inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] bg-white/90 px-4 py-2 text-[13.5px] font-medium text-[#0A2540] shadow-[0_1px_2px_rgba(10,37,64,0.04)] hover:border-[#0284C7]/50 hover:bg-[#F6F9FC] hover:text-[#013163] transition-all"
            >
              <span>Contact Us</span>
            </Link>

            <Link
              href="/book-an-appointment"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#013163] to-[#0284C7] px-3.5 sm:px-5 py-2 text-[12.5px] sm:text-[13.5px] font-medium text-white ring-1 ring-inset ring-white/15 shadow-[0_6px_16px_-6px_rgba(1,49,99,0.45)] hover:from-[#0A2540] hover:to-[#013163] hover:shadow-[0_10px_22px_-8px_rgba(1,49,99,0.55)] transition-all whitespace-nowrap"
            >
              <span className="hidden sm:inline">Book a Consultation</span>
              <span className="sm:hidden">Book Call</span>
              <ArrowRight
                className="h-3.5 w-3.5 hidden sm:block transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>
        </div>
      </header>

      {/* Wireframe-Exact Floating White Rounded Menu Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={closeDrawer}
              className="absolute inset-0 bg-[#0A1624]/50 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ opacity: 0, x: -18, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -16, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              aria-label="TIS Labs navigation drawer"
              className={cn(
                "fixed top-3 left-3 bottom-3 max-h-[calc(100vh-24px)] flex flex-col lg:flex-row overflow-hidden rounded-[28px] bg-white shadow-[0_28px_70px_-14px_rgba(10,22,36,0.42)]",
                activePanel
                  ? "w-[calc(100vw-24px)] max-w-[780px]"
                  : "w-[calc(100vw-24px)] max-w-[320px]"
              )}
            >
              {/* Primary Drawer Column — drills down cleanly on mobile */}
              <div
                className={cn(
                  "w-full lg:w-[320px] shrink-0 flex-col lg:h-full bg-white px-5 sm:px-6 py-6 sm:py-7 overflow-y-auto",
                  activePanel ? "hidden lg:flex" : "flex h-full"
                )}
              >
                {/* Drawer Header: Logo + X */}
                <div className="flex items-center justify-between mb-5 px-1">
                  <Link href="/" onClick={closeDrawer} className="flex items-center gap-2">
                    <TisLogo variant="color" layout="horizontal" size="sm" />
                  </Link>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    aria-label="Close navigation menu"
                    className="rounded-lg p-1.5 text-[#334155] hover:text-[#0A2540] hover:bg-[#F6F9FC] transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" strokeWidth={1.6} />
                  </button>
                </div>

                {/* Mobile-only Search inside Drawer */}
                <div className="sm:hidden mb-4 px-1">
                  <div className="flex items-center gap-2.5 h-10 rounded-lg border-[1.5px] border-[#94A3B8] bg-[#F6F9FC] px-3 focus-within:border-[#0284C7] focus-within:bg-white transition-colors">
                    <Search className="h-4 w-4 text-[#475569] shrink-0" strokeWidth={1.75} />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search services, industries..."
                      aria-label="Search TIS Labs"
                      className="w-full bg-transparent text-[14px] text-[#0A2540] placeholder:text-[#475569]/75 focus:outline-none"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        aria-label="Clear search"
                        className="text-[#475569] hover:text-[#0A2540] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    )}
                  </div>
                  {query.trim().length > 0 && (
                    <div className="mt-2 max-h-48 overflow-y-auto rounded-xl border border-[#E2E8F0] bg-white p-2 space-y-1 shadow-sm">
                      {searchResults.services.map((s) => (
                        <Link
                          key={s.id}
                          href={SERVICE_ROUTES[s.id] ?? "/services"}
                          onClick={closeDrawer}
                          className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[13.5px] text-[#0A2540] hover:bg-[#F6F9FC]"
                        >
                          <ServiceIcon name={s.icon} className="h-4 w-4 text-[#0284C7] shrink-0" />
                          <span className="truncate">{s.title}</span>
                        </Link>
                      ))}
                      {searchResults.industries.map((i) => (
                        <Link
                          key={i.id}
                          href={INDUSTRY_ROUTES[i.id] ?? "/industries"}
                          onClick={closeDrawer}
                          className="block rounded-lg px-2.5 py-1.5 text-[13px] text-[#334155] hover:bg-[#F6F9FC]"
                        >
                          {i.title}
                        </Link>
                      ))}
                      {searchResults.services.length === 0 &&
                        searchResults.industries.length === 0 && (
                          <p className="py-2 text-center text-xs text-[#475569]">
                            No results for &ldquo;{query}&rdquo;
                          </p>
                        )}
                    </div>
                  )}
                </div>

                {/* Drawer Items matching uploaded wireframe exactly */}
                <nav className="flex-1 overflow-y-auto flex flex-col">
                  <Link
                    href="/"
                    onClick={closeDrawer}
                    className="flex items-center rounded-lg px-2.5 py-2.5 text-[15px] text-[#334155] hover:text-[#0A2540] hover:bg-[#F6F9FC] transition-colors"
                  >
                    Home
                  </Link>

                  {(
                    [
                      { id: "services", label: "Services" },
                      { id: "solutions", label: "Solutions" },
                      { id: "security", label: "Security" },
                    ] as const
                  ).map((item) => {
                    const isActive = activePanel === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          setActivePanel(isActive ? null : item.id)
                        }
                        onMouseEnter={() => setActivePanel(item.id)}
                        className={cn(
                          "w-full flex items-center justify-between rounded-lg px-2.5 py-2.5 text-[15px] transition-colors cursor-pointer text-left",
                          isActive
                            ? "bg-[#F6F9FC] text-[#013163] font-medium"
                            : "text-[#334155] hover:text-[#0A2540] hover:bg-[#F6F9FC]"
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronRight
                          className={cn(
                            "h-4 w-4 transition-transform",
                            isActive
                              ? "text-[#0284C7] translate-x-0.5"
                              : "text-[#64748B]"
                          )}
                          strokeWidth={1.6}
                        />
                      </button>
                    );
                  })}

                  <div className="my-3.5 border-t border-[#E2E8F0] mx-2" />

                  <button
                    type="button"
                    onClick={() =>
                      setActivePanel(
                        activePanel === "support" ? null : "support"
                      )
                    }
                    onMouseEnter={() => setActivePanel("support")}
                    className={cn(
                      "w-full flex items-center justify-between rounded-lg px-2.5 py-2.5 text-[15px] transition-colors cursor-pointer text-left",
                      activePanel === "support"
                        ? "bg-[#F6F9FC] text-[#013163] font-medium"
                        : "text-[#334155] hover:text-[#0A2540] hover:bg-[#F6F9FC]"
                    )}
                  >
                    <span>Support</span>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 transition-transform",
                        activePanel === "support"
                          ? "text-[#0284C7] translate-x-0.5"
                          : "text-[#64748B]"
                      )}
                      strokeWidth={1.6}
                    />
                  </button>

                  <Link
                    href="/resources?tab=case-studies"
                    onClick={closeDrawer}
                    className="flex items-center rounded-lg px-2.5 py-2.5 text-[15px] text-[#334155] hover:text-[#0A2540] hover:bg-[#F6F9FC] transition-colors"
                  >
                    Case Studies
                  </Link>

                  <Link
                    href="/resources"
                    onClick={closeDrawer}
                    className="flex items-center rounded-lg px-2.5 py-2.5 text-[15px] text-[#334155] hover:text-[#0A2540] hover:bg-[#F6F9FC] transition-colors"
                  >
                    Resource Centre
                  </Link>

                  <Link
                    href="/about"
                    onClick={closeDrawer}
                    className="flex items-center rounded-lg px-2.5 py-2.5 text-[15px] text-[#334155] hover:text-[#0A2540] hover:bg-[#F6F9FC] transition-colors"
                  >
                    About Us
                  </Link>

                  <div className="h-7 shrink-0" />

                  <Link
                    href="/careers"
                    onClick={closeDrawer}
                    className="flex items-center rounded-lg px-2.5 py-2.5 text-[15px] text-[#334155] hover:text-[#0A2540] hover:bg-[#F6F9FC] transition-colors"
                  >
                    Careers
                  </Link>
                  <Link
                    href="/contact-us"
                    onClick={closeDrawer}
                    className="flex items-center rounded-lg px-2.5 py-2.5 text-[15px] text-[#334155] hover:text-[#0A2540] hover:bg-[#F6F9FC] transition-colors"
                  >
                    Contact Us
                  </Link>
                </nav>
              </div>

              {/* Clean Expandable Flyout Panel (appears when hovering/clicking an item with >) */}
              {activePanel && (
                <div className="flex-1 lg:border-l border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-7 overflow-y-auto h-full">
                  <div className="flex lg:hidden items-center justify-between mb-4 pb-3 border-b border-[#E2E8F0]">
                    <button
                      type="button"
                      onClick={() => setActivePanel(null)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#013163] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4 rotate-180" strokeWidth={1.75} />
                      <span>Back to Menu</span>
                    </button>
                    <button
                      type="button"
                      onClick={closeDrawer}
                      aria-label="Close navigation menu"
                      className="rounded-lg p-1.5 text-[#334155] hover:bg-white cursor-pointer"
                    >
                      <X className="h-5 w-5" strokeWidth={1.6} />
                    </button>
                  </div>
                  {activePanel === "services" && (
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#475569]">
                          All 11 Service Categories
                        </h3>
                        <Link
                          href="/services"
                          onClick={closeDrawer}
                          className="text-xs font-medium text-[#0284C7] hover:text-[#013163] inline-flex items-center gap-1"
                        >
                          View all <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                        {SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            href={SERVICE_ROUTES[service.id] ?? "/services"}
                            onClick={closeDrawer}
                            className="group flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-white transition-colors"
                          >
                            <ServiceIcon
                              name={service.icon}
                              className="h-4 w-4 text-[#0284C7] shrink-0"
                            />
                            <span className="text-[14px] text-[#0A2540] group-hover:text-[#013163]">
                              {service.title}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {activePanel === "solutions" && (
                    <div>
                      <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#475569] mb-5">
                        Solutions
                      </h3>
                      <div className="space-y-1.5">
                        {SOLUTIONS_MENU.map((item) => (
                          <Link
                            key={item.title}
                            href={item.href}
                            onClick={closeDrawer}
                            className="block rounded-xl px-4 py-3 hover:bg-white transition-colors"
                          >
                            <p className="text-[14.5px] font-medium text-[#0A2540]">
                              {item.title}
                            </p>
                            <p className="text-[13px] text-[#475569] mt-0.5">
                              {item.desc}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {activePanel === "security" && (
                    <div>
                      <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#475569] mb-5">
                        Security &amp; Compliance
                      </h3>
                      <div className="space-y-1.5">
                        {SECURITY_MENU.map((item) => (
                          <Link
                            key={item.title}
                            href={item.href}
                            onClick={closeDrawer}
                            className="block rounded-xl px-4 py-3 hover:bg-white transition-colors"
                          >
                            <p className="text-[14.5px] font-medium text-[#0A2540]">
                              {item.title}
                            </p>
                            <p className="text-[13px] text-[#475569] mt-0.5">
                              {item.desc}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {activePanel === "support" && (
                    <div>
                      <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#475569] mb-5">
                        Customer Support
                      </h3>
                      <div className="space-y-1.5">
                        {SUPPORT_MENU.map((item) => (
                          <Link
                            key={item.title}
                            href={item.href}
                            onClick={closeDrawer}
                            className="block rounded-xl px-4 py-3 hover:bg-white transition-colors"
                          >
                            <p className="text-[14.5px] font-medium text-[#0A2540]">
                              {item.title}
                            </p>
                            <p className="text-[13px] text-[#475569] mt-0.5">
                              {item.desc}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
