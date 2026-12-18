"use client";

import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { DematActionButton } from "@/components/DematActionButton";
import { HeroEntrance } from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import { TornPaperEdge } from "@/components/ScrapbookElements";
import { ServiceIcon } from "@/components/ServiceIcon";
import { financialServices, type ServiceCategory } from "@/data/services";

const filterOptions: Array<"All" | ServiceCategory> = [
  "All",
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

export function ServicesPageClient() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ServiceCategory>("All");

  const visibleServices =
    selectedCategory === "All"
      ? financialServices
      : financialServices.filter((s) => s.category === selectedCategory);

  return (
    <div className="bg-[#fff3e7]">
      {/* Header */}
      <section className="bg-craft-hero pt-28 md:pt-32 overflow-hidden">
        <div className="craft-shell pb-14 md:pb-20">
          <HeroEntrance delay={0}>
            <span className="inline-block rounded-full bg-[#ffffff]/85 border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
              Authorised Financial Services
            </span>
          </HeroEntrance>
          <HeroEntrance delay={0.08}>
            <h1 className="mt-4 craft-heading-lg text-[#030302] max-w-4xl">
              {financialServices.length} integrated investment, protection &amp; wealth capabilities.
            </h1>
          </HeroEntrance>
          <HeroEntrance delay={0.16}>
            <p className="mt-4 text-[18px] leading-relaxed text-[#41413f] max-w-2xl">
              Facilitated through Three Arrows Legacy in association with Nuvama Wealth—spanning
              capital markets, managed funds, fixed income, insurance protection, and holistic financial planning.
            </p>
          </HeroEntrance>

          {/* Filter Chips */}
          <HeroEntrance delay={0.24}>
            <div
              className="mt-8 grid grid-cols-2 sm:inline-flex sm:flex-wrap gap-1.5 rounded-[18px] sm:rounded-full bg-[#ffffff]/90 border border-[#e1e1e1] p-1.5 shadow-[var(--shadow-sm)] w-full sm:w-auto"
              role="tablist"
              aria-label="Filter Services"
            >
              {filterOptions.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative rounded-[12px] sm:rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-center craft-transition cursor-pointer ${
                      active
                        ? "text-[#ffffff]"
                        : "text-[#41413f] hover:bg-[#efefef] hover:text-[#030302]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="servicesFilterPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-[12px] sm:rounded-full bg-[#030302]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </HeroEntrance>
        </div>
        <TornPaperEdge fill="#fff3e7" />
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="craft-shell grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {visibleServices.map((service, idx) => (
              <motion.article
                key={service.slug}
                id={service.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-7 md:p-8 flex flex-col justify-between shadow-[var(--shadow-xl)] craft-transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#efefef]">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-[14px] ${categoryTint[service.category]} flex items-center justify-center text-[#030302] shrink-0`}
                      >
                        <ServiceIcon name={service.iconName} className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-[#41413f] block">
                          {service.category}
                        </span>
                        <h2 className="font-sans text-xl md:text-2xl font-bold text-[#030302]">
                          {service.title}
                        </h2>
                      </div>
                    </div>
                    {service.image && (
                      <div className="w-16 h-16 rounded-[14px] overflow-hidden border border-[#e1e1e1] bg-[#fff3e7] shrink-0">
                        <Image
                          src={service.image.src}
                          alt={service.image.alt}
                          width={96}
                          height={96}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <p className="mt-4 text-[15px] font-medium text-[#030302]">{service.overview}</p>
                  <p className="mt-2 text-sm leading-6 text-[#41413f]">
                    {service.detailedDescription}
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#efefef]">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#41413f] mb-2">
                        Key Features
                      </h3>
                      <ul className="space-y-1.5">
                        {service.keyFeatures.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-xs text-[#41413f]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#030302] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#41413f] mb-2">
                        Benefits
                      </h3>
                      <ul className="space-y-1.5">
                        {service.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs text-[#41413f]">
                            <span className="text-[#ff4500] font-bold shrink-0" aria-hidden="true">•</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#efefef] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#030302] text-[#ffffff] px-5 py-2.5 text-xs font-medium hover:bg-[#41413f] craft-transition"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-1.5 rounded-[14px] border border-[#e1e1e1] bg-[#f7f7f7] text-[#030302] px-4 py-2.5 text-xs font-medium hover:bg-[#efefef] craft-transition"
                  >
                    <span>Contact Advisor</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Advisory Framework Band */}
      <section className="py-10">
        <Reveal className="craft-shell">
          <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-7 md:p-9 shadow-[var(--shadow-xl)]">
            <span className="inline-block rounded-full bg-[#b8caf5]/60 px-3.5 py-1 text-xs font-semibold text-[#030302]">
              Portfolio Architecture Guide
            </span>
            <h2 className="mt-3 craft-heading-sm text-[#030302]">
              Matching financial instruments to time horizons
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                {
                  horizon: "0–3 Years",
                  title: "Liquidity & Stability",
                  detail: "Corporate Fixed Deposits, liquid/debt funds, and high-grade short-duration bonds.",
                },
                {
                  horizon: "3–7 Years",
                  title: "Balanced Growth",
                  detail: "Hybrid mutual funds, staggered SIPs, and primary IPO allocations.",
                },
                {
                  horizon: "7+ Years",
                  title: "Core Compounding",
                  detail: "Direct NSE/BSE equities, diversified equity SIPs, and PMS/AIF mandates.",
                },
                {
                  horizon: "Ongoing",
                  title: "Family Protection",
                  detail: "Term life insurance, health super top-ups, and retirement annuity planning.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-[16px] border border-[#efefef] bg-[#fff3e7]/60 p-4"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0087ff]">
                    {item.horizon}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-[#030302]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#41413f]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Bottom CTA */}
      <section className="py-10 md:py-16">
        <Reveal className="craft-shell">
          <div className="rounded-[24px] bg-[#030302] text-[#ffffff] p-8 md:p-12 shadow-[var(--shadow-xl)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="inline-block rounded-full bg-[#fde99b] px-3 py-1 text-xs font-semibold text-[#030302]">
                Tailored Portfolio Guidance
              </span>
              <h2 className="mt-3 craft-heading-sm text-[#ffffff]">
                Unsure which asset mix fits your goals?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <DematActionButton label="Open Demat Account" variant="soft" />
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-[14px] border border-[#ffffff]/25 px-6 py-3.5 text-sm font-medium text-[#ffffff] hover:bg-[#ffffff]/10 craft-transition"
              >
                Talk to an Advisor
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
