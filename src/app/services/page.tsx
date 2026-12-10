"use client";

import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DematActionButton } from "@/components/DematActionButton";
import { TornPaperEdge } from "@/components/ScrapbookElements";
import { ServiceIcon } from "@/components/ServiceIcon";
import { financialServices, type ServiceCategory } from "@/data/services";

const filterOptions: Array<"All" | ServiceCategory> = [
  "All",
  "Capital Markets",
  "Managed Investments",
  "Fixed Income & Alternates",
  "Advisory & Legacy",
];

const categoryTint: Record<ServiceCategory, string> = {
  "Capital Markets": "bg-[#9bd8a9]/45",
  "Managed Investments": "bg-[#fde99b]/60",
  "Fixed Income & Alternates": "bg-[#b8caf5]/55",
  "Advisory & Legacy": "bg-[#9ed4ef]/55",
};

export default function ServicesPage() {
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
          <span className="inline-block rounded-full bg-[#ffffff]/85 border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
            Authorised Financial Services
          </span>
          <h1 className="mt-4 craft-heading-lg text-[#030302] max-w-4xl">
            Twelve integrated investment &amp; wealth capabilities.
          </h1>
          <p className="mt-4 text-[18px] leading-relaxed text-[#41413f] max-w-2xl">
            Facilitated through Three Arrow Legacy in association with Nuvama Wealth—spanning
            capital markets, managed funds, fixed income, and holistic financial planning.
          </p>

          {/* Filter Chips */}
          <div
            className="mt-8 inline-flex flex-wrap gap-1.5 rounded-full bg-[#ffffff]/90 border border-[#e1e1e1] p-1.5 shadow-[var(--shadow-sm)]"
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
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium craft-transition cursor-pointer ${
                    active
                      ? "bg-[#030302] text-[#ffffff]"
                      : "text-[#41413f] hover:bg-[#efefef] hover:text-[#030302]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
        <TornPaperEdge fill="#fff3e7" />
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="craft-shell grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleServices.map((service) => (
            <article
              key={service.slug}
              id={service.id}
              className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-7 md:p-8 flex flex-col justify-between shadow-[var(--shadow-xl)] hover:-translate-y-0.5 craft-transition"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#efefef]">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-[14px] ${categoryTint[service.category]} flex items-center justify-center text-[#030302]`}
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
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#030302] shrink-0 mt-0.5" />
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
                          <span className="text-[#ff4500] font-bold shrink-0">•</span>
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
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-1.5 rounded-[14px] border border-[#e1e1e1] bg-[#f7f7f7] text-[#030302] px-4 py-2.5 text-xs font-medium hover:bg-[#efefef] craft-transition"
                >
                  <span>Contact Advisor</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-10 md:py-16">
        <div className="craft-shell">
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
        </div>
      </section>
    </div>
  );
}
