"use client";

import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { IpoRecord } from "@/app/api/ipo/route";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { TiltCard } from "@/components/motion/TiltCard";
import { siteConfig } from "@/config/siteConfig";
import { financialServices, type ServiceCategory } from "@/data/services";
import { ServiceIcon } from "./ServiceIcon";

interface FeaturedSolutionTab {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  swatch: string;
  image?: {
    src: string;
    alt: string;
  };
  metrics: Array<{ label: string; value: string }>;
}

const featuredSolutionsTabs: FeaturedSolutionTab[] = [
  {
    id: "equities",
    label: "Equity & Derivatives",
    eyebrow: "Direct Market Execution",
    title: "Research-backed participation across NSE & BSE equities",
    description:
      "Combine disciplined capital allocation with fast Demat execution, derivatives hedging frameworks, and transparent portfolio tracking through Nuvama Wealth infrastructure.",
    bullets: [
      "Cash delivery & intraday execution with real-time margin visibility",
      "Index and stock Futures & Options for structured portfolio hedging",
      "Unified CDSL/NSDL Demat custody and corporate action tracking",
    ],
    primaryHref: "/services/equity-stock-trading",
    primaryLabel: "Explore Equity Trading",
    secondaryHref: "/open-account",
    secondaryLabel: "Open Demat Account",
    swatch: "bg-[#9bd8a9]",
    metrics: [
      { label: "Exchanges", value: "NSE & BSE" },
      { label: "Onboarding", value: "Assisted Digital KYC" },
      { label: "Advisory Desk", value: "Dedicated RM" },
    ],
  },
  {
    id: "mutual-funds",
    label: "Mutual Funds & SIPs",
    eyebrow: "Goal-Aligned Compounding",
    title: "Structured SIP portfolios built around real family milestones",
    description:
      "Move beyond ad-hoc fund selection. We align equity, hybrid, ELSS, and debt mutual funds to your horizon, liquidity needs, and periodic rebalancing schedule.",
    bullets: [
      "Goal-linked SIP, STP, and SWP execution across asset classes",
      "Portfolio overlap checks and rolling-return manager screening",
      "Consolidated XIRR and capital-gains reporting at family level",
    ],
    primaryHref: "/services/mutual-funds-sips",
    primaryLabel: "Explore Mutual Funds",
    secondaryHref: "/contact?service=Mutual+Funds+%26+SIPs",
    secondaryLabel: "Review Existing Portfolio",
    swatch: "bg-[#fde99b]",
    metrics: [
      { label: "Categories", value: "Equity / Hybrid / Debt" },
      { label: "Review Cadence", value: "Quarterly" },
      { label: "Tracking", value: "Family Consolidated" },
    ],
  },
  {
    id: "pms-aif",
    label: "PMS & AIF Solutions",
    eyebrow: "HNI & Institutional Mandates",
    title: "High-conviction managed strategies for sophisticated wealth",
    description:
      "Access vetted Portfolio Management Services and Category I, II & III Alternative Investment Funds with independent manager evaluation and clear risk governance.",
    bullets: [
      "Direct security ownership in your individual Demat account (PMS)",
      "Private credit, venture, and long-short diversification (AIF)",
      "Rigorous due diligence on drawdown history, fees, and lock-in norms",
    ],
    primaryHref: "/services/pms",
    primaryLabel: "Explore PMS & AIFs",
    secondaryHref: "/contact?service=Portfolio+Management+Services+(PMS)",
    secondaryLabel: "Speak with HNI Desk",
    swatch: "bg-[#b8caf5]",
    metrics: [
      { label: "PMS Min (SEBI)", value: "₹50 Lakhs" },
      { label: "AIF Min (SEBI)", value: "₹1 Crore" },
      { label: "Oversight", value: "Mandate Monitoring" },
    ],
  },
  {
    id: "wealth-planning",
    label: "Wealth & Goal Planning",
    eyebrow: "Holistic Legacy Architecture",
    title: "Multi-asset wealth structuring, fixed income & life goals",
    description:
      "Connect everyday savings, sovereign and corporate bonds, and family retirement or education milestones under one disciplined, inflation-aware roadmap.",
    bullets: [
      "Bespoke asset allocation across equity, debt, bonds & alternates",
      "Retirement corpus modelling, education milestones & cash-flow buffers",
      "Consolidated family reporting and periodic rebalancing reviews",
    ],
    primaryHref: "/services/wealth-management",
    primaryLabel: "Explore Wealth Management",
    secondaryHref: "/services/financial-planning",
    secondaryLabel: "View Financial Planning",
    swatch: "bg-[#9bd8a9]",
    metrics: [
      { label: "Horizon", value: "Multi-Generational" },
      { label: "Fixed Income", value: "Bonds & Corporate FDs" },
      { label: "Reviews", value: "Quarterly Calibration" },
    ],
  },
  {
    id: "fixed-deposits",
    label: "Fixed Deposits (FD) & Bonds",
    eyebrow: "Predictable Fixed Income",
    title: "High-rated Corporate FDs, G-Secs & scheduled payout ladders",
    description:
      "Lock in predictable yields with AAA / AA+ rated NBFC and corporate Fixed Deposits, RBI bonds, and Sovereign Gold / Tax-free instruments structured around your cash-flow calendar.",
    bullets: [
      "Issuer credit screening focused on AAA / AA+ corporate & NBFC FDs",
      "Cumulative & non-cumulative payouts (monthly, quarterly, annual, maturity)",
      "Senior citizen rate advantages & seamless maturity-ladder diversification",
    ],
    primaryHref: "/services/corporate-fixed-deposits",
    primaryLabel: "Explore Corporate FDs",
    secondaryHref: "/services/fixed-income-bonds",
    secondaryLabel: "View Fixed Income & Bonds",
    swatch: "bg-[#b8caf5]",
    image: {
      src: "/images/service-fd-bonds.jpg",
      alt: "Corporate fixed deposits, bond certificates, and scheduled calendar interest payouts",
    },
    metrics: [
      { label: "Instruments", value: "Corporate FDs & Bonds" },
      { label: "Tenures", value: "12 to 60 Months" },
      { label: "Payouts", value: "Monthly / Cumulative" },
    ],
  },
  {
    id: "insurance-protection",
    label: "Insurance & Protection",
    eyebrow: "Life, Health, Pension & Child Goals",
    title: "Comprehensive family, health, pension & education protection",
    description:
      "Shield household wealth against medical shocks, income loss, and longevity risk with pure term life cover, Super Top-Up health policies, guaranteed annuities, and child education plans.",
    bullets: [
      "Pure Term & Whole-Life policies sized scientifically to family liabilities",
      "Family Floater Health, Senior Citizen & Critical Illness Super Top-Up cover",
      "Guaranteed Pension Annuities & Child Education Waiver-of-Premium plans",
    ],
    primaryHref: "/services/term-life-insurance",
    primaryLabel: "Explore Insurance Advisory",
    secondaryHref: "/services/pension-retirement-plans",
    secondaryLabel: "View Pension & Education Plans",
    swatch: "bg-[#9bd8a9]",
    image: {
      src: "/images/service-insurance.jpg",
      alt: "Umbrella and shield protecting family health, child education, and pension milestones",
    },
    metrics: [
      { label: "Personal Cover", value: "Term, Health & Critical" },
      { label: "Goal Plans", value: "Pension & Child Education" },
      { label: "Asset Cover", value: "Motor, Travel & SME" },
    ],
  },
];

const categories: ServiceCategory[] = [
  "Capital Markets",
  "Managed Investments",
  "Fixed Income & Alternates",
  "Insurance & Protection",
  "Advisory & Legacy",
];

const categoryTint: Record<ServiceCategory, string> = {
  "Capital Markets": "bg-[#9bd8a9]/45",
  "Managed Investments": "bg-[#fde99b]/60",
  "Fixed Income & Alternates": "bg-[#b8caf5]/55",
  "Insurance & Protection": "bg-[#9bd8a9]/55",
  "Advisory & Legacy": "bg-[#9ed4ef]/55",
};

export function ServicesExplorerStage() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("Capital Markets");
  const filteredServices = financialServices.filter((s) => s.category === activeCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Service Categories"
          className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1.5 rounded-[18px] sm:rounded-full bg-[#ffffff] border border-[#e1e1e1] p-1.5 shadow-[var(--shadow-sm)] w-full sm:w-auto"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-[12px] sm:rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-center craft-transition cursor-pointer ${
                  isActive
                    ? "text-[#ffffff]"
                    : "text-[#41413f] hover:bg-[#efefef] hover:text-[#030302]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="servicesCategoryPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-[12px] sm:rounded-full bg-[#030302]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#030302] hover:text-[#0087ff] underline underline-offset-4 shrink-0"
        >
          <span>View all {financialServices.length} services</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredServices.map((service, idx) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <TiltCard maxTilt={5} cursorLabel="Explore ↗" className="rounded-[20px]">
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative z-10 h-full rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-7 flex flex-col justify-between shadow-[var(--shadow-md-2)] hover:shadow-[var(--shadow-xl)] craft-transition"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`w-11 h-11 rounded-[14px] ${categoryTint[service.category]} flex items-center justify-center text-[#030302] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                      >
                        <ServiceIcon name={service.iconName} className="w-5 h-5" />
                      </div>
                      <span className="rounded-full bg-[#f7f7f7] border border-[#e1e1e1] px-3 py-1 text-[11px] font-medium text-[#41413f]">
                        {service.shortTitle}
                      </span>
                    </div>

                    <h3 className="mt-5 text-[20px] font-bold text-[#030302] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#41413f]">
                      {service.overview}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0087ff] group-hover:underline underline-offset-4">
                    <span>Explore capability</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function FeaturedSolutionsTabs() {
  const [activeId, setActiveId] = useState(featuredSolutionsTabs[0].id);
  const current =
    featuredSolutionsTabs.find((t) => t.id === activeId) || featuredSolutionsTabs[0];

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Featured Investment Solutions"
        className="grid grid-cols-2 sm:inline-flex sm:flex-wrap gap-1.5 rounded-[18px] sm:rounded-full bg-[#ffffff] border border-[#e1e1e1] p-1.5 shadow-[var(--shadow-sm)] w-full sm:w-auto"
      >
        {featuredSolutionsTabs.map((tab) => {
          const isSelected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(tab.id)}
              className={`relative rounded-[12px] sm:rounded-full px-3 sm:px-5 py-2.5 text-xs sm:text-sm font-medium text-center craft-transition cursor-pointer ${
                isSelected
                  ? "text-[#ffffff]"
                  : "text-[#41413f] hover:bg-[#efefef] hover:text-[#030302]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="featuredSolutionPill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-[12px] sm:rounded-full bg-[#030302]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-7 md:p-10 shadow-[var(--shadow-xl)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <span className="inline-block rounded-full bg-[#fde99b]/70 px-3 py-1 text-xs font-semibold text-[#030302]">
                {current.eyebrow}
              </span>
              <h3 className="mt-4 craft-heading-sm text-[#030302] font-serif-display">
                {current.title}
              </h3>
              <p className="mt-4 text-[16px] leading-relaxed text-[#41413f] max-w-2xl">
                {current.description}
              </p>

              <ul className="mt-6 space-y-3">
                {current.bullets.map((bullet, idx) => (
                  <motion.li
                    key={bullet}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.06 }}
                    className="flex items-start gap-3 text-[15px] text-[#41413f]"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#030302] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Magnetic strength={0.22}>
                <Link
                  href={current.primaryHref}
                  className="tal-magnetic-btn group inline-flex items-center gap-2 rounded-full bg-[#030302] text-[#ffffff] px-6 py-3.5 text-[15px] font-medium hover:bg-[#41413f] hover:shadow-[var(--shadow-md)] craft-transition"
                >
                  <span className="relative z-10">{current.primaryLabel}</span>
                  <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <Link
                href={current.secondaryHref}
                className="text-[15px] font-semibold text-[#0087ff] hover:underline underline-offset-4 craft-transition"
              >
                {current.secondaryLabel}
              </Link>
            </div>
          </div>

          {/* Layered Collage Snapshot Card */}
          <div className="lg:col-span-5 relative">
            <div
              aria-hidden="true"
              className={`hidden sm:block absolute -inset-2 rounded-[26px] ${current.swatch} bg-paper-dots rotate-1 transition-colors duration-300`}
            />
            <TiltCard
              dark
              maxTilt={4}
              className="relative h-full rounded-[20px] bg-[#030302] text-[#ffffff] p-7 md:p-8 flex flex-col justify-between shadow-[var(--shadow-md)]"
            >
              <div className="relative z-10">
                {current.image && (
                  <ClipReveal variant="curtain-up" trigger="mount" className="mb-5 rounded-[14px]">
                    <div className="overflow-hidden rounded-[14px] border border-[#ffffff]/15 bg-[#fff3e7]">
                      <Image
                        src={current.image.src}
                        alt={current.image.alt}
                        width={520}
                        height={320}
                        className="h-40 w-full object-cover"
                      />
                    </div>
                  </ClipReveal>
                )}
                <p className="text-xs font-semibold uppercase tracking-wider text-[#fde99b]">
                  Mandate Snapshot
                </p>

                <div className="mt-6 space-y-3">
                  {current.metrics.map((m, mIdx) => (
                    <motion.div
                      key={m.label}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.32, delay: mIdx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      className="rounded-[14px] bg-[#ffffff] px-4 py-3.5 flex items-center justify-between gap-4"
                    >
                      <span className="text-sm text-[#41413f]">{m.label}</span>
                      <span className="text-sm font-bold text-[#030302]">{m.value}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <p className="relative z-10 mt-8 text-xs leading-5 text-[#bebbba] pt-4 border-t border-[#ffffff]/15">
                Facilitated through Three Arrows Legacy in association with Nuvama Wealth. Product
                suitability depends on investor profile and regulatory eligibility.
              </p>
            </TiltCard>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function IpoSpotlight() {
  const [ipos, setIpos] = useState<IpoRecord[]>([]);
  const [configured, setConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/ipo")
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data?.ipos) ? (data.ipos as IpoRecord[]) : [];
        const preferred = list.filter((i) => i.status === "open" || i.status === "upcoming");
        setConfigured(Boolean(data?.configured) && list.length > 0);
        setIpos((preferred.length > 0 ? preferred : list).slice(0, 3));
      })
      .catch(() => {
        if (!active) return;
        setConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] shadow-[var(--shadow-xl)] overflow-hidden">
      <div className="p-6 md:p-8 border-b border-[#efefef] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#9bd8a9]/45 px-3 py-1 text-xs font-semibold text-[#030302]">
            <span className="w-2 h-2 rounded-full bg-[#0b6e27] animate-pulse" aria-hidden="true" />
            Primary Market Desk — Live NSE Schedule
          </span>
          <h2 className="mt-2.5 craft-heading-sm text-[#030302]">
            New &amp; Upcoming IPOs
          </h2>
        </div>
        <Link
          href="/ipo-centre"
          className="inline-flex items-center gap-2 rounded-full bg-[#030302] text-[#ffffff] px-5 py-2.5 text-sm font-medium hover:bg-[#41413f] hover:shadow-[var(--shadow-md)] craft-transition self-start md:self-auto"
        >
          <span>Open IPO Centre</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {configured === null ? (
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#efefef]">
          {[1, 2, 3].map((n) => (
            <div key={n} className="p-6 md:p-7 space-y-4 animate-pulse">
              <div className="h-4 w-28 rounded-full bg-[#efefef]" />
              <div className="h-6 w-48 rounded-full bg-[#efefef]" />
              <div className="space-y-2 pt-2">
                <div className="h-4 w-full rounded-full bg-[#f7f7f7]" />
                <div className="h-4 w-5/6 rounded-full bg-[#f7f7f7]" />
              </div>
            </div>
          ))}
        </div>
      ) : configured && ipos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#efefef]">
          {ipos.map((ipo, idx) => (
            <motion.div
              key={ipo.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <TiltCard
                maxTilt={3.5}
                cursorLabel="IPO ↗"
                className="p-6 md:p-7 flex flex-col justify-between hover:bg-[#fff3e7]/35 transition-colors h-full"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#41413f]">
                      {ipo.category} • {ipo.exchange}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                        ipo.status === "open"
                          ? "bg-[#9bd8a9]/55 text-[#030302]"
                          : ipo.status === "upcoming"
                          ? "bg-[#fde99b]/70 text-[#030302]"
                          : "bg-[#efefef] text-[#41413f]"
                      }`}
                    >
                      {ipo.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#030302]">{ipo.companyName}</h3>
                  {ipo.summary && (
                    <p className="mt-1 text-xs font-medium text-[#0087ff]">{ipo.summary}</p>
                  )}
                  <dl className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#41413f]">Dates</dt>
                      <dd className="font-semibold text-[#030302] text-right">
                        {ipo.openDate} – {ipo.closeDate}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#41413f]">Price Band</dt>
                      <dd className="font-semibold text-[#030302] text-right">{ipo.priceBand}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#41413f]">Issue Size</dt>
                      <dd className="font-semibold text-[#030302] text-right">{ipo.issueSize}</dd>
                    </div>
                  </dl>
                </div>
                <div className="relative z-10 mt-6 pt-4 border-t border-[#efefef] flex items-center justify-between">
                  <Link
                    href="/ipo-centre"
                    className="text-sm font-semibold text-[#0087ff] hover:underline underline-offset-4"
                  >
                    Details
                  </Link>
                  <Link
                    href={`/contact?service=${encodeURIComponent(`IPO: ${ipo.companyName}`)}`}
                    className="rounded-full bg-[#fde99b] px-4 py-1.5 text-xs font-semibold text-[#030302] hover:bg-[#9bd8a9] craft-transition"
                  >
                    Apply / Enquire
                  </Link>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h3 className="text-xl font-bold text-[#030302]">
              No active public issues returned right now
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#41413f]">
              Visit the full IPO Centre for recently closed listings or verify official public issue
              calendars directly on NSE and BSE below.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.urls.nseIpoPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[14px] border border-[#e1e1e1] bg-[#f7f7f7] px-4 py-2.5 text-sm font-medium text-[#030302] hover:bg-[#9bd8a9]/35 craft-transition"
              >
                <span>NSE IPO Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#0087ff]" />
              </a>
              <a
                href={siteConfig.urls.bseIpoPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[14px] border border-[#e1e1e1] bg-[#f7f7f7] px-4 py-2.5 text-sm font-medium text-[#030302] hover:bg-[#fde99b]/45 craft-transition"
              >
                <span>BSE Public Issues</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#0087ff]" />
              </a>
            </div>
            <Link
              href="/contact?service=IPO+Investments"
              className="text-sm font-semibold text-[#0087ff] hover:underline underline-offset-4"
            >
              Request IPO desk assistance →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
