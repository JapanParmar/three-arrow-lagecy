"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FaqAccordion } from "@/components/FaqAccordion";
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
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#D6DCE5] bg-[#F5F7FA] py-14 md:py-20 bg-hairline-grid">
        <div className="tal-shell">
          <div className="max-w-3xl">
            <span className="font-mono-micro text-[#174EA6]">INVESTOR KNOWLEDGE BASE</span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#0B1F3A]">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-lg leading-7 text-[#525B6C]">
              Structured answers covering Demat &amp; KYC onboarding, trading, mutual funds, IPO
              applications, PMS/AIF eligibility, and regulatory safeguards.
            </p>
          </div>

          {/* Search & Categories */}
          <div className="mt-8 space-y-4">
            <div className="relative max-w-md">
              <Search
                className="w-4 h-4 text-[#525B6C] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g., KYC, IPO, PMS, DDPI)..."
                aria-label="Search FAQs"
                className="w-full h-11 pl-10 pr-4 bg-white border border-[#D6DCE5] text-sm text-[#0B1F3A] focus:border-[#174EA6] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="FAQ Categories">
              {(["All", ...faqCategories] as const).map((cat) => {
                const selected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 font-mono-micro border tal-transition-micro cursor-pointer ${
                      selected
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
        </div>
      </section>

      {/* Accordion List */}
      <section className="py-16 border-b border-[#D6DCE5]">
        <div className="tal-shell max-w-4xl">
          {filtered.length > 0 ? (
            <div className="border border-[#D6DCE5] bg-white p-6 md:p-8">
              <FaqAccordion items={filtered} defaultOpenFirst />
            </div>
          ) : (
            <div className="border border-[#D6DCE5] bg-[#F5F7FA] p-8 text-center">
              <p className="text-base font-medium text-[#0B1F3A]">
                No FAQs matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("All");
                }}
                className="mt-4 bg-[#0B1F3A] text-white px-4 py-2 font-mono-micro cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-14 bg-[#F5F7FA]">
        <div className="tal-shell flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="font-mono-micro text-[#174EA6]">NEED PERSONALISED CLARITY?</span>
            <h2 className="mt-1 text-2xl font-semibold text-[#0B1F3A]">
              Speak directly with our advisory desk.
            </h2>
          </div>
          <Link
            href="/contact"
            className="bg-[#0B1F3A] text-white px-6 py-3.5 text-sm font-medium hover:bg-[#174EA6] tal-transition-micro"
          >
            Contact Us →
          </Link>
        </div>
      </section>
    </div>
  );
}
