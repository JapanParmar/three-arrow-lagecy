"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TornPaperEdge } from "@/components/ScrapbookElements";
import { faqCategories, faqs, type FaqCategory } from "@/data/faqs";

export default function FaqsPage() {
  const [activeCategory, setActiveCategory] = useState<"All" | FaqCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = faqs.filter((item) => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="bg-[#fff3e7]">
      {/* Header */}
      <section className="bg-craft-hero pt-28 md:pt-32 overflow-hidden">
        <div className="craft-shell pb-14 md:pb-20">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#ffffff]/85 border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
              Investor Knowledge Base
            </span>
            <h1 className="mt-4 craft-heading-lg text-[#030302]">Frequently Asked Questions</h1>
            <p className="mt-4 text-[18px] leading-relaxed text-[#41413f]">
              Structured answers covering Demat &amp; KYC onboarding, trading, mutual funds, IPO
              applications, PMS/AIF eligibility, and regulatory safeguards.
            </p>
          </div>

          {/* Search & Categories */}
          <div className="mt-8 space-y-4">
            <div className="relative max-w-md">
              <Search
                className="w-4 h-4 text-[#41413f] absolute left-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g., KYC, IPO, PMS, DDPI)..."
                aria-label="Search FAQs"
                className="w-full h-12 pl-11 pr-4 rounded-[14px] bg-[#ffffff] border border-[#e1e1e1] text-sm text-[#030302] shadow-[var(--shadow-sm)] focus:border-[#030302] focus:outline-none"
              />
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full bg-[#ffffff]/90 border border-[#e1e1e1] p-1.5 shadow-[var(--shadow-sm)]"
              role="tablist"
              aria-label="FAQ Categories"
            >
              {(["All", ...faqCategories] as const).map((cat) => {
                const selected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-medium craft-transition cursor-pointer ${
                      selected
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
        </div>
        <TornPaperEdge fill="#fff3e7" />
      </section>

      {/* Accordion List */}
      <section className="py-16 md:py-24">
        <div className="craft-shell max-w-4xl">
          {filtered.length > 0 ? (
            <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-8 shadow-[var(--shadow-xl)]">
              <FaqAccordion items={filtered} defaultOpenFirst />
            </div>
          ) : (
            <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-10 text-center shadow-[var(--shadow-xl)]">
              <p className="text-base font-medium text-[#030302]">
                No FAQs matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("All");
                }}
                className="mt-4 rounded-full bg-[#030302] text-[#ffffff] px-5 py-2.5 text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-10 md:py-16">
        <div className="craft-shell max-w-4xl">
          <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-8 shadow-[var(--shadow-xl)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="inline-block rounded-full bg-[#fde99b] px-3 py-1 text-xs font-semibold text-[#030302]">
                Need Personalised Clarity?
              </span>
              <h2 className="mt-2.5 craft-heading-sm text-[#030302]">
                Speak directly with our advisory desk.
              </h2>
            </div>
            <Link
              href="/contact"
              className="rounded-full bg-[#030302] text-[#ffffff] px-6 py-3.5 text-sm font-medium hover:bg-[#41413f] craft-transition shrink-0"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
