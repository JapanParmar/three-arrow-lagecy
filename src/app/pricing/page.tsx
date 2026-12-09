import type { Metadata } from "next";
import { AlertCircle, Check } from "lucide-react";
import Link from "next/link";
import { DematActionButton } from "@/components/DematActionButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PricingTableInteractive } from "@/components/PricingTableInteractive";
import { faqs } from "@/data/faqs";
import { brokeragePlans, pricingVerificationNotice } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Pricing & Brokerage",
  description:
    "Explore Three Arrow Legacy account tiers, brokerage tariff comparison schedule, and statutory fee disclosures.",
};

export default function PricingPage() {
  const tradingFaqs = faqs.filter((f) => f.category === "Trading, Demat & Brokerage");

  return (
    <div className="bg-white">
      {/* Header (Blueprint /pricing layout) */}
      <section className="border-b border-[#D6DCE5] bg-[#F5F7FA] py-14 md:py-20 bg-hairline-grid">
        <div className="tal-shell">
          <div className="max-w-3xl">
            <span className="font-mono-micro text-[#174EA6]">PRICING &amp; BROKERAGE</span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#0B1F3A]">
              Transparent tariffs aligned with your investing cadence.
            </h1>
            <p className="mt-4 text-lg leading-7 text-[#525B6C]">
              Compare account onboarding structures across Three Arrow Legacy and Nuvama Wealth
              franchise brokerage schedules.
            </p>
          </div>

          {/* Verification Integrity Banner */}
          <div className="mt-8 border border-[#C9A34A] bg-[#FBF7EC] p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#0B1F3A] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm leading-6 text-[#0B1F3A]">
              <strong>Tariff Verification Notice:</strong> {pricingVerificationNotice}
            </p>
          </div>
        </div>
      </section>

      {/* Three Plan Cards (Blueprint 3-column 0px radius hairline cards) */}
      <section className="py-16 border-b border-[#D6DCE5]">
        <div className="tal-shell grid grid-cols-1 lg:grid-cols-3 gap-6">
          {brokeragePlans.map((plan) => (
            <div
              key={plan.id}
              className={`border p-8 flex flex-col justify-between ${
                plan.recommended
                  ? "border-[#0B1F3A] bg-[#F5F7FA]/60 ring-1 ring-[#0B1F3A]"
                  : "border-[#D6DCE5] bg-white"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-2xl font-semibold text-[#0B1F3A]">{plan.name}</h2>
                  {plan.badge && (
                    <span
                      className={`font-mono-micro px-2.5 py-1 border ${
                        plan.recommended
                          ? "bg-[#0B1F3A] text-[#C9A34A] border-[#0B1F3A]"
                          : "bg-[#F5F7FA] text-[#525B6C] border-[#D6DCE5]"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-6 text-[#525B6C]">{plan.description}</p>

                <div className="mt-6 pt-6 border-t border-[#D6DCE5]">
                  <div className="text-3xl font-semibold text-[#0B1F3A]">
                    {plan.priceHeadline}
                  </div>
                  <p className="mt-1 text-xs font-mono text-[#525B6C]">{plan.priceSublabel}</p>
                </div>

                <div className="mt-6">
                  {plan.ctaHref === "/open-account" ? (
                    <DematActionButton label={plan.ctaLabel} variant="navy" className="w-full" />
                  ) : (
                    <Link
                      href={plan.ctaHref}
                      className={`block w-full text-center py-4 px-5 text-sm font-medium tal-transition-micro ${
                        plan.recommended
                          ? "bg-[#C9A34A] text-[#0B1F3A] font-semibold hover:bg-[#0B1F3A] hover:text-white"
                          : "border border-[#0B1F3A] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white"
                      }`}
                    >
                      {plan.ctaLabel}
                    </Link>
                  )}
                </div>

                <p className="mt-7 font-mono-micro text-[#525B6C]">INCLUDES:</p>
                <ul className="mt-3 space-y-2.5">
                  {plan.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#252B36]">
                      <Check className="w-4 h-4 text-[#174EA6] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Feature Comparison Table */}
      <section className="py-16 bg-[#F5F7FA] border-b border-[#D6DCE5]">
        <div className="tal-shell">
          <div className="mb-8">
            <span className="font-mono-micro text-[#174EA6]">DETAILED SCHEDULE</span>
            <h2 className="mt-2 text-3xl font-semibold text-[#0B1F3A]">
              Brokerage &amp; Statutory Comparison Table
            </h2>
            <p className="mt-2 text-sm text-[#525B6C]">
              Click any <span className="font-semibold">?</span> icon for an explanation of how
              that charge applies.
            </p>
          </div>
          <PricingTableInteractive />
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16">
        <div className="tal-shell max-w-4xl">
          <span className="font-mono-micro text-[#174EA6]">PRICING &amp; TRADING FAQS</span>
          <h2 className="mt-2 text-3xl font-semibold text-[#0B1F3A] mb-6">
            Tariff &amp; Settlement Questions
          </h2>
          <div className="border border-[#D6DCE5] p-6 md:p-8 bg-white">
            <FaqAccordion items={tradingFaqs} defaultOpenFirst />
          </div>
        </div>
      </section>
    </div>
  );
}
