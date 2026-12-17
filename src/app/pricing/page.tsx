import type { Metadata } from "next";
import { AlertCircle, Check } from "lucide-react";
import Link from "next/link";
import { DematActionButton } from "@/components/DematActionButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroEntrance, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { PricingTableInteractive } from "@/components/PricingTableInteractive";
import { Reveal } from "@/components/Reveal";
import { CollageSwatch, TornPaperEdge } from "@/components/ScrapbookElements";
import { faqs } from "@/data/faqs";
import { brokeragePlans, pricingVerificationNotice } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Pricing & Brokerage",
  description:
    "Explore Three Arrow Legacy account tiers, brokerage tariff comparison schedule, and statutory fee disclosures.",
};

const SHOW_PRICING = false;

export default function PricingPage() {
  const tradingFaqs = faqs.filter((f) => f.category === "Trading, Demat & Brokerage");

  return (
    <div className="bg-[#fff3e7]">
      {!SHOW_PRICING && (
        <section className="py-36 md:py-44">
          <div className="craft-shell max-w-2xl text-center">
            <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-8 md:p-12 shadow-[var(--shadow-xl)]">
              <span className="inline-block rounded-full bg-[#9bd8a9]/55 px-3.5 py-1 text-xs font-semibold text-[#030302]">
                Advisory Desk
              </span>
              <h1 className="mt-4 craft-heading-sm text-[#030302]">
                Tariff details are shared directly by our advisory desk.
              </h1>
              <p className="mt-3 text-sm leading-6 text-[#41413f]">
                Connect with a Three Arrows Legacy advisor for tailored account onboarding and
                verified brokerage schedules.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="rounded-full bg-[#030302] text-[#ffffff] px-6 py-3 text-sm font-medium hover:bg-[#41413f] craft-transition"
                >
                  Talk to an Advisor →
                </Link>
                <Link
                  href="/services"
                  className="rounded-[14px] border border-[#e1e1e1] bg-[#f7f7f7] text-[#030302] px-6 py-3 text-sm font-medium hover:bg-[#efefef] craft-transition"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
      {SHOW_PRICING && (
        <>
      {/* Header */}
      <section className="bg-craft-hero pt-28 md:pt-32 overflow-hidden">
        <div className="craft-shell pb-14 md:pb-20">
          <div className="max-w-3xl">
            <HeroEntrance delay={0}>
              <span className="inline-block rounded-full bg-[#ffffff]/85 border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
                Pricing &amp; Brokerage
              </span>
            </HeroEntrance>
            <HeroEntrance delay={0.08}>
              <h1 className="mt-4 craft-heading-lg text-[#030302]">
                Transparent tariffs aligned with your investing cadence.
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.16}>
              <p className="mt-4 text-[18px] leading-relaxed text-[#41413f]">
                Compare account onboarding structures across Three Arrows Legacy and Nuvama Wealth
                franchise brokerage schedules.
              </p>
            </HeroEntrance>
          </div>

          {/* Verification Integrity Banner */}
          <HeroEntrance delay={0.24}>
            <div className="mt-8 rounded-[16px] border border-[#e1e1e1] bg-[#fde99b]/85 p-4 md:p-5 flex items-start gap-3 shadow-[var(--shadow-sm)]">
              <AlertCircle className="w-5 h-5 text-[#030302] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm leading-6 text-[#030302]">
                <strong>Tariff Verification Notice:</strong> {pricingVerificationNotice}
              </p>
            </div>
          </HeroEntrance>
        </div>
        <TornPaperEdge fill="#fff3e7" />
      </section>

      {/* Three Plan Cards */}
      <section className="py-16 md:py-24">
        <StaggerGroup className="craft-shell grid grid-cols-1 lg:grid-cols-3 gap-7">
          {brokeragePlans.map((plan) => (
            <StaggerItem key={plan.id} hoverLift className="relative flex">
              {plan.recommended && (
                <CollageSwatch
                  color="marigold"
                  className="hidden sm:block absolute -inset-2 -rotate-1 opacity-85"
                />
              )}
              <div
                className={`relative w-full rounded-[24px] border p-8 flex flex-col justify-between shadow-[var(--shadow-xl)] ${
                  plan.recommended
                    ? "border-[#030302] bg-[#ffffff]"
                    : "border-[#e1e1e1] bg-[#ffffff]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-sans text-2xl font-bold text-[#030302]">{plan.name}</h2>
                    {plan.badge && (
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          plan.recommended
                            ? "bg-[#030302] text-[#fde99b]"
                            : "bg-[#f7f7f7] text-[#41413f] border border-[#e1e1e1]"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-6 text-[#41413f]">{plan.description}</p>

                  <div className="mt-6 pt-6 border-t border-[#efefef]">
                    <div className="text-3xl font-bold text-[#030302]">{plan.priceHeadline}</div>
                    <p className="mt-1 text-xs text-[#41413f]">{plan.priceSublabel}</p>
                  </div>

                  <div className="mt-6">
                    {plan.ctaHref === "/open-account" ? (
                      <DematActionButton label={plan.ctaLabel} variant="pill" className="w-full" />
                    ) : (
                      <Link
                        href={plan.ctaHref}
                        className={`block w-full text-center rounded-full py-3.5 px-5 text-sm font-semibold craft-transition ${
                          plan.recommended
                            ? "bg-[#030302] text-[#ffffff] hover:bg-[#41413f] hover:shadow-[var(--shadow-md)]"
                            : "border border-[#e1e1e1] bg-[#f7f7f7] text-[#030302] hover:bg-[#efefef]"
                        }`}
                      >
                        {plan.ctaLabel}
                      </Link>
                    )}
                  </div>

                  <p className="mt-7 text-xs font-semibold uppercase tracking-wider text-[#41413f]">
                    Includes:
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {plan.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#41413f]">
                        <Check className="w-4 h-4 text-[#030302] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Detailed Feature Comparison Table */}
      <section className="py-12 md:py-20">
        <Reveal className="craft-shell">
          <div className="mb-8">
            <span className="inline-block rounded-full bg-[#9bd8a9]/55 px-3.5 py-1 text-xs font-semibold text-[#030302]">
              Detailed Schedule
            </span>
            <h2 className="mt-3 craft-heading-sm text-[#030302]">
              Brokerage &amp; Statutory Comparison Table
            </h2>
            <p className="mt-2 text-sm text-[#41413f]">
              Click any <span className="font-semibold">?</span> icon for an explanation of how
              that charge applies.
            </p>
          </div>
          <PricingTableInteractive />
        </Reveal>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-20">
        <Reveal className="craft-shell max-w-4xl">
          <span className="inline-block rounded-full bg-[#b8caf5]/65 px-3.5 py-1 text-xs font-semibold text-[#030302]">
            Pricing &amp; Trading FAQs
          </span>
          <h2 className="mt-3 craft-heading-sm text-[#030302] mb-6">
            Tariff &amp; Settlement Questions
          </h2>
          <div className="rounded-[24px] border border-[#e1e1e1] p-6 md:p-8 bg-[#ffffff] shadow-[var(--shadow-xl)]">
            <FaqAccordion items={tradingFaqs} defaultOpenFirst />
          </div>
        </Reveal>
      </section>
        </>
      )}
    </div>
  );
}
