import {
  ArrowRight,
  Building,
  Compass,
  Landmark,
  ShieldCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import { DematActionButton } from "@/components/DematActionButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  FeaturedSolutionsTabs,
  IpoSpotlight,
  ServicesExplorerStage,
} from "@/components/HomeInteractive";
import { MarketTicker } from "@/components/MarketTicker";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/config/siteConfig";
import { faqs } from "@/data/faqs";

export default function HomePage() {
  const homeFaqs = faqs.slice(0, 5);

  return (
    <div className="bg-white">
      {/* 1. HERO BANNER (Reference 888px editorial hero proportion) */}
      <section className="relative border-b border-[#D6DCE5] bg-hairline-grid">
        <div className="tal-shell py-14 md:py-24">
          <div className="max-w-5xl mx-auto text-center">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 border border-[#D6DCE5] bg-white px-4 py-1.5">
              <span className="w-2 h-2 bg-[#C9A34A]" aria-hidden="true" />
              <span className="font-mono-micro text-[#0B1F3A]">
                {siteConfig.brand.name} • {siteConfig.brand.partnerAssociation}
              </span>
            </div>

            {/* Required Hero Headline */}
            <h1 className="mt-7 text-[42px] sm:text-[56px] lg:text-[74px] leading-[1.04] font-semibold tracking-[-0.03em] text-[#0B1F3A]">
              {siteConfig.brand.heroHeadline}
            </h1>

            {/* Required Supporting Text */}
            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg leading-7 text-[#525B6C]">
              {siteConfig.brand.heroSupportingText}
            </p>

            {/* Centered 840px Dual CTA Row (Reference 72px tall CTA proportion) */}
            <div className="mt-9 max-w-[840px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
              <DematActionButton
                label="Open Demat Account"
                variant="gold"
                className="min-h-[68px] text-base font-semibold"
              />
              <Link
                href="/contact"
                className="tal-cta-corner inline-flex items-center justify-center gap-2 min-h-[68px] px-6 py-4 text-base font-semibold bg-[#0B1F3A] text-white border border-[#0B1F3A] hover:bg-[#174EA6] hover:border-[#174EA6] tal-transition-micro"
              >
                <span>Talk to an Advisor</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Mono utility strip */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <span className="border border-[#D6DCE5] bg-white px-4 py-2 font-mono-micro text-[#252B36]">
                {siteConfig.brand.tagline}
              </span>
              <Link
                href="/ipo-centre"
                className="border border-[#D6DCE5] bg-white px-4 py-2 font-mono-micro text-[#174EA6] hover:border-[#0B1F3A] tal-transition-micro"
              >
                EXPLORE IPO CENTRE →
              </Link>
            </div>
          </div>

          {/* 3 Editorial Pillar Strip (Reference customer-proof row proportion) */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 border border-[#D6DCE5] bg-white divide-y md:divide-y-0 md:divide-x divide-[#D6DCE5]">
            {[
              {
                label: "01 / PRIMARY IDENTITY",
                title: "Dedicated Three Arrow Legacy Desk",
                copy: "Personalised relationship servicing, goal alignment, and structured portfolio reviews.",
              },
              {
                label: "02 / FRANCHISE INFRASTRUCTURE",
                title: "Backed by Nuvama Wealth Association",
                copy: "Regulated broking, depository custody, and multi-asset execution infrastructure.",
              },
              {
                label: "03 / TRANSPARENT GOVERNANCE",
                title: "Verified Facts & Clear Disclosures",
                copy: "No hidden markups, strict SEBI compliance alignment, and documented investor rights.",
              },
            ].map((item) => (
              <div key={item.label} className="p-6">
                <span className="font-mono-micro text-[#174EA6]">{item.label}</span>
                <h2 className="mt-2 text-lg font-semibold text-[#0B1F3A]">{item.title}</h2>
                <p className="mt-1.5 text-sm leading-6 text-[#525B6C]">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. BRAND MARQUEE BAND (Reference Section 2 breathing marquee) */}
      <div className="border-b border-[#D6DCE5] bg-white py-5 overflow-hidden">
        <div className="tal-marquee-track items-center gap-10">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0 pr-10">
              {[
                "BUILDING WEALTH. CREATING LEGACIES.",
                "EQUITY & STOCK TRADING",
                "MUTUAL FUNDS & SIPS",
                "IPO CENTRE",
                "PMS & ALTERNATIVE INVESTMENTS",
                "FIXED INCOME & CORPORATE BONDS",
                "NUVAMA WEALTH – FRANCHISE PARTNER",
              ].map((phrase) => (
                <span
                  key={phrase}
                  className="text-xl md:text-2xl font-semibold tracking-tight text-[#0B1F3A]/85 flex items-center gap-6 whitespace-nowrap"
                >
                  <span>{phrase}</span>
                  <span className="text-[#C9A34A]" aria-hidden="true">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. LIVE MARKET OVERVIEW (Sensex & Nifty 50) */}
      <MarketTicker />

      {/* 4. MAIN BRAND INTRODUCTION & THREE JUMP CARDS (Reference Section 3) */}
      <section className="py-16 md:py-20 border-b border-[#D6DCE5]">
        <div className="tal-shell">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
              <div className="lg:col-span-7">
                <span className="font-mono-micro text-[#174EA6]">ABOUT THREE ARROW LEGACY</span>
                <h2 className="mt-2 text-3xl md:text-5xl font-semibold text-[#0B1F3A] leading-[1.08]">
                  Personalised wealth discipline, built for generational continuity.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base leading-7 text-[#525B6C]">
                  As an independent franchise partner associated with Nuvama Wealth, Three Arrow
                  Legacy bridges institutional-grade capital market access with patient,
                  human-centred financial planning.
                </p>
                <Link
                  href="/about"
                  className="mt-3 inline-flex items-center gap-1.5 font-mono-micro text-[#0B1F3A] hover:text-[#174EA6]"
                >
                  READ OUR STORY →
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                tag: "PILLAR 01",
                title: "Capital Markets & Trading",
                description:
                  "Direct NSE & BSE equity execution, Demat custody, derivatives hedging, and primary IPO access.",
                href: "/services/equity-stock-trading",
                cta: "Explore Markets",
              },
              {
                tag: "PILLAR 02",
                title: "Managed Portfolios & SIPs",
                description:
                  "Goal-based Mutual Funds, disciplined SIPs, and high-conviction Portfolio Management Services (PMS).",
                href: "/services/mutual-funds-sips",
                cta: "Explore Managed Wealth",
              },
              {
                tag: "PILLAR 03",
                title: "Fixed Income & Planning",
                description:
                  "Government & corporate bonds, corporate FDs, AIFs, Pre-IPO access, and holistic financial planning.",
                href: "/services/wealth-management",
                cta: "Explore Planning",
              },
            ].map((card, i) => (
              <Reveal key={card.tag} delayMs={i * 75}>
                <Link
                  href={card.href}
                  className="group flex flex-col justify-between h-full border border-[#D6DCE5] bg-white hover:border-[#0B1F3A] tal-transition-micro"
                >
                  <div className="h-28 bg-[#F5F7FA] bg-dot-grid border-b border-[#D6DCE5] p-6 flex items-start justify-between">
                    <span className="font-mono-micro text-[#174EA6] bg-white border border-[#D6DCE5] px-2.5 py-1">
                      {card.tag}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#0B1F3A] group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-[#0B1F3A]">{card.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#525B6C]">{card.description}</p>
                    <span className="mt-4 inline-block font-mono-micro text-[#174EA6]">
                      {card.cta} →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FINANCIAL SERVICES OVERVIEW (12 Authorised Services Explorer) */}
      <section className="py-16 md:py-20 bg-[#F5F7FA] border-b border-[#D6DCE5]">
        <div className="tal-shell">
          <Reveal>
            <div className="max-w-3xl mb-10">
              <span className="font-mono-micro text-[#174EA6]">FINANCIAL SERVICES OVERVIEW</span>
              <h2 className="mt-2 text-3xl md:text-5xl font-semibold text-[#0B1F3A]">
                Every core wealth capability under one trusted roof.
              </h2>
            </div>
          </Reveal>
          <ServicesExplorerStage />
        </div>
      </section>

      {/* 6. FEATURED INVESTMENT SOLUTIONS (Interactive Tabbed Showcase) */}
      <section className="py-16 md:py-20 border-b border-[#D6DCE5]">
        <div className="tal-shell">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="font-mono-micro text-[#174EA6]">FEATURED INVESTMENT SOLUTIONS</span>
                <h2 className="mt-2 text-3xl md:text-5xl font-semibold text-[#0B1F3A]">
                  Tailored strategies across market cycles.
                </h2>
              </div>
              <Link
                href="/pricing"
                className="font-mono-micro text-[#0B1F3A] hover:text-[#174EA6] shrink-0"
              >
                VIEW PRICING &amp; BROKERAGE →
              </Link>
            </div>
          </Reveal>
          <FeaturedSolutionsTabs />
        </div>
      </section>

      {/* 7. IPO SPOTLIGHT */}
      <section className="py-16 md:py-20 bg-[#F5F7FA] border-b border-[#D6DCE5]">
        <div className="tal-shell">
          <IpoSpotlight />
        </div>
      </section>

      {/* 8. WHY CHOOSE THREE ARROW LEGACY? */}
      <section className="py-16 md:py-20 border-b border-[#D6DCE5]">
        <div className="tal-shell">
          <Reveal>
            <div className="max-w-3xl mb-10">
              <span className="font-mono-micro text-[#174EA6]">
                WHY CHOOSE THREE ARROW LEGACY?
              </span>
              <h2 className="mt-2 text-3xl md:text-5xl font-semibold text-[#0B1F3A]">
                Built on clarity, discipline, and enduring accountability.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#D6DCE5] divide-y md:divide-y-0 md:divide-x divide-[#D6DCE5]">
            {[
              {
                icon: Compass,
                title: "Goal-First Advisory",
                desc: "Every recommendation starts with your horizon, liquidity needs, and risk comfort—never product quotas.",
              },
              {
                icon: Landmark,
                title: "Institutional Platform",
                desc: "Seamless access to Nuvama Wealth's research, depository custody, and multi-asset execution rails.",
              },
              {
                icon: ShieldCheck,
                title: "Compliance & Transparency",
                desc: "Clear disclosure of product risks, fee schedules, and direct regulated settlement channels.",
              },
              {
                icon: Users,
                title: "Dedicated Servicing",
                desc: "Real human support for KYC updates, corporate actions, SIP modifications, and quarterly reviews.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-7 bg-white">
                  <div className="w-10 h-10 border border-[#D6DCE5] bg-[#F5F7FA] flex items-center justify-center text-[#0B1F3A]">
                    <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#0B1F3A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#525B6C]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. OUR ASSOCIATION WITH NUVAMA WEALTH (Dark #0B1F3A contrast band) */}
      <section className="bg-[#0B1F3A] text-white py-16 md:py-20 border-b border-[#213757] bg-dot-grid-dark">
        <div className="tal-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono-micro text-[#C9A34A]">
                STRATEGIC FRANCHISE ASSOCIATION
              </span>
              <h2 className="mt-2 text-3xl md:text-5xl font-semibold text-white leading-[1.1]">
                Our Association with Nuvama Wealth
              </h2>
              <p className="mt-5 text-base leading-7 text-white/80 max-w-2xl">
                Three Arrow Legacy operates as an associated franchise partner of Nuvama Wealth.
                This structure gives our clients the best of two worlds: Nuvama Wealth&apos;s
                established broking, Demat, and investment product infrastructure paired with Three
                Arrow Legacy&apos;s boutique, relationship-driven local advisory.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-[#C9A34A] text-[#0B1F3A] px-5 py-3 text-sm font-semibold hover:bg-white tal-transition-micro"
                >
                  <span>Understand Our Partnership</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/regulatory"
                  className="inline-flex items-center gap-2 border border-white/30 text-white px-5 py-3 text-sm font-medium hover:border-[#C9A34A] hover:text-[#C9A34A] tal-transition-micro"
                >
                  <span>Regulatory Disclosures</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-3">
              {[
                {
                  role: "THREE ARROW LEGACY (PRIMARY BRAND)",
                  text: "Client relationship ownership, financial goal discovery, local KYC assistance, and ongoing portfolio reviews.",
                },
                {
                  role: "NUVAMA WEALTH (FRANCHISE PARTNER PLATFORM)",
                  text: "Principal trading & depository infrastructure, clearing & settlement, research reports, and multi-asset execution.",
                },
                {
                  role: "CLEAR BOUNDARY",
                  text: "Three Arrow Legacy is an independent franchise partner website and not the official corporate website of Nuvama Wealth.",
                },
              ].map((block) => (
                <div
                  key={block.role}
                  className="border border-[#213757] bg-[#071528] p-5 flex items-start gap-3"
                >
                  <Building className="w-4 h-4 text-[#C9A34A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-mono-micro text-[#C9A34A]">{block.role}</p>
                    <p className="mt-1.5 text-sm leading-6 text-white/80">{block.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. HOW IT WORKS */}
      <section className="py-16 md:py-20 border-b border-[#D6DCE5]">
        <div className="tal-shell">
          <Reveal>
            <div className="max-w-3xl mb-10">
              <span className="font-mono-micro text-[#174EA6]">HOW IT WORKS</span>
              <h2 className="mt-2 text-3xl md:text-5xl font-semibold text-[#0B1F3A]">
                Four deliberate steps from discovery to compounding.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "STEP 01",
                title: "Discovery Consultation",
                desc: "Share your financial goals, liquidity timelines, and existing holdings with a Three Arrow Legacy advisor.",
              },
              {
                step: "STEP 02",
                title: "Seamless KYC & Account Setup",
                desc: "Complete guided 2-in-1 Demat & Trading onboarding via official Nuvama Wealth franchise KYC workflows.",
              },
              {
                step: "STEP 03",
                title: "Structured Allocation",
                desc: "Deploy capital thoughtfully across equities, SIPs, IPOs, fixed income, or HNI mandates aligned to your plan.",
              },
              {
                step: "STEP 04",
                title: "Ongoing Review & Rebalancing",
                desc: "Track performance with consolidated reporting and disciplined quarterly portfolio recalibration.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="border border-[#D6DCE5] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-micro text-[#174EA6] border border-[#D6DCE5] bg-[#F5F7FA] px-2.5 py-1 inline-block">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-[#0B1F3A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#525B6C]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQS */}
      <section className="py-16 md:py-20 bg-[#F5F7FA] border-b border-[#D6DCE5]">
        <div className="tal-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <span className="font-mono-micro text-[#174EA6]">FREQUENTLY ASKED QUESTIONS</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-[#0B1F3A]">
                Clear answers before you invest.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#525B6C]">
                Have questions on Demat onboarding, brokerage clarity, IPOs, or regulatory safety?
              </p>
              <Link
                href="/faqs"
                className="mt-5 inline-flex items-center gap-2 border border-[#0B1F3A] bg-white px-4 py-2.5 font-mono-micro text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white tal-transition-micro"
              >
                View All FAQs →
              </Link>
            </div>
            <div className="lg:col-span-8 bg-white border border-[#D6DCE5] p-6 md:p-8">
              <FaqAccordion items={homeFaqs} defaultOpenFirst />
            </div>
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA BAND */}
      <section className="bg-[#0B1F3A] text-white py-16 md:py-20">
        <div className="tal-shell text-center max-w-4xl mx-auto">
          <span className="font-mono-micro text-[#C9A34A]">{siteConfig.brand.tagline}</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold text-white">
            Ready to build a disciplined long-term portfolio?
          </h2>
          <p className="mt-4 text-base text-white/80 max-w-2xl mx-auto leading-7">
            Open your Demat &amp; Trading account through our Nuvama Wealth franchise onboarding or
            speak directly with a Three Arrow Legacy advisor.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <DematActionButton label="Open Demat Account" variant="gold" />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-white px-6 py-4 text-[15px] font-medium text-white hover:bg-white hover:text-[#0B1F3A] tal-transition-micro"
            >
              <span>Talk to an Advisor</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
