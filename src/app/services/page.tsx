"use client";

import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DematActionButton } from "@/components/DematActionButton";
import { ServiceIcon } from "@/components/ServiceIcon";
import { financialServices, type ServiceCategory } from "@/data/services";

const filterOptions: Array<"All" | ServiceCategory> = [
  "All",
  "Capital Markets",
  "Managed Investments",
  "Fixed Income & Alternates",
  "Advisory & Legacy",
];

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ServiceCategory>("All");

  const visibleServices =
    selectedCategory === "All"
      ? financialServices
      : financialServices.filter((s) => s.category === selectedCategory);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#D6DCE5] bg-[#F5F7FA] py-14 md:py-20 bg-hairline-grid">
        <div className="tal-shell">
          <span className="font-mono-micro text-[#174EA6]">AUTHORISED FINANCIAL SERVICES</span>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#0B1F3A] max-w-4xl">
            Twelve integrated investment &amp; wealth capabilities.
          </h1>
          <p className="mt-4 text-lg leading-7 text-[#525B6C] max-w-2xl">
            Facilitated through Three Arrow Legacy in association with Nuvama Wealth—spanning
            capital markets, managed funds, fixed income, and holistic financial planning.
          </p>

          {/* Filter Chips */}
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter Services">
            {filterOptions.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 font-mono-micro border tal-transition-micro cursor-pointer ${
                    active
                      ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                      : "bg-white text-[#252B36] border-[#D6DCE5] hover:border-[#0B1F3A]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-20 border-b border-[#D6DCE5]">
        <div className="tal-shell grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleServices.map((service) => (
            <article
              key={service.slug}
              id={service.id}
              className="border border-[#D6DCE5] bg-white p-7 md:p-8 flex flex-col justify-between hover:border-[#0B1F3A] tal-transition-micro"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E7ECF2]">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 border border-[#D6DCE5] bg-[#F5F7FA] flex items-center justify-center text-[#0B1F3A]">
                      <ServiceIcon name={service.iconName} className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-mono-micro text-[#174EA6] block">
                        {service.category}
                      </span>
                      <h2 className="text-xl md:text-2xl font-semibold text-[#0B1F3A]">
                        {service.title}
                      </h2>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm font-medium text-[#0B1F3A]">{service.overview}</p>
                <p className="mt-2 text-sm leading-6 text-[#525B6C]">
                  {service.detailedDescription}
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E7ECF2]">
                  <div>
                    <h3 className="font-mono-micro text-[#525B6C] mb-2">KEY FEATURES</h3>
                    <ul className="space-y-1.5">
                      {service.keyFeatures.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs text-[#252B36]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#174EA6] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono-micro text-[#525B6C] mb-2">BENEFITS</h3>
                    <ul className="space-y-1.5">
                      {service.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs text-[#252B36]">
                          <span className="text-[#C9A34A] font-bold shrink-0">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#D6DCE5] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 bg-[#0B1F3A] text-white px-4 py-2.5 text-xs font-mono uppercase tracking-[0.05em] hover:bg-[#174EA6] tal-transition-micro"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-1.5 border border-[#0B1F3A] text-[#0B1F3A] px-4 py-2.5 text-xs font-mono uppercase tracking-[0.05em] hover:bg-[#F5F7FA] tal-transition-micro"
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
      <section className="bg-[#0B1F3A] text-white py-14">
        <div className="tal-shell flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="font-mono-micro text-[#C9A34A]">TAILORED PORTFOLIO GUIDANCE</span>
            <h2 className="mt-1 text-2xl md:text-3xl font-semibold text-white">
              Unsure which asset mix fits your goals?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <DematActionButton label="Open Demat Account" variant="gold" />
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white px-6 py-4 text-sm font-medium text-white hover:bg-white hover:text-[#0B1F3A] tal-transition-micro"
            >
              Talk to an Advisor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
