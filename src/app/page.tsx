import {
  ArrowRight,
  Briefcase,
  Building,
  Compass,
  Landmark,
  PieChart,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DematActionButton } from "@/components/DematActionButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroPhoneCallback } from "@/components/HeroPhoneCallback";
import {
  FeaturedSolutionsTabs,
  IpoSpotlight,
  ServicesExplorerStage,
} from "@/components/HomeInteractive";
import { MarketTicker } from "@/components/MarketTicker";
import {
  AmbientHeroOrbs,
  FloatingAmbient,
  HeroEntrance,
  HeroParallaxStage,
  ParallaxLayer,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import {
  CollageSwatch,
  PaperTape,
  TornPaperEdge,
} from "@/components/ScrapbookElements";
import ClientFeedback from "@/components/ui/testimonial";
import type { Metadata } from "next";
import { siteConfig } from "@/config/siteConfig";
import { listPublishedFaqs } from "@/db/repositories/faqs";
import { listPublishedTestimonials } from "@/db/repositories/testimonials";
import { buildFaqPageJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Building Wealth. Creating Legacies.",
  description:
    "Three Arrows Legacy (Nuvama Wealth – Franchise Partner) offers disciplined equity trading, Demat accounts, Mutual Funds & SIPs, IPO access, Corporate FDs, Insurance, PMS, and AIF wealth advisory.",
  path: "/",
});

export default async function HomePage() {
  const [allFaqs, testimonials] = await Promise.all([
    listPublishedFaqs(),
    listPublishedTestimonials(),
  ]);
  const homeFaqs = allFaqs.slice(0, 5);
  const faqJsonLd = buildFaqPageJsonLd(homeFaqs);

  return (
    <div className="bg-[#fff3e7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* 1. FULL-BLEED SKY HERO WITH SCRAPBOOK COLLAGE */}
      <section className="relative bg-craft-hero pt-24 sm:pt-28 md:pt-32 overflow-hidden">
        <AmbientHeroOrbs />
        <div className="craft-shell pb-12 sm:pb-16 md:pb-24 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Soft Paper Badge + Three Arrows Logo Crest */}
            <HeroEntrance delay={0}>
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#ffffff]/90 backdrop-blur-xs border border-[#e1e1e1] px-4 py-1.5 shadow-[var(--shadow-subtle)]">
                <Image
                  src="/images/three-arrows-mark.png"
                  alt=""
                  width={20}
                  height={20}
                  className="w-5 h-5 object-contain"
                />
                <span className="text-xs sm:text-[13px] font-medium text-[#030302]">
                  Three Arrows Legacy • {siteConfig.brand.partnerAssociation}
                </span>
              </div>
            </HeroEntrance>

            {/* Required Hero Headline in UntitledSerifFont (Lora) */}
            <HeroEntrance delay={0.08}>
              <h1 className="mt-7 craft-display text-[#030302]">
                {siteConfig.brand.heroHeadline}
              </h1>
            </HeroEntrance>

            {/* Required Supporting Text */}
            <HeroEntrance delay={0.16}>
              <p className="mt-6 max-w-2xl mx-auto text-[17px] sm:text-[19px] leading-relaxed text-[#41413f]">
                {siteConfig.brand.heroSupportingText}
              </p>
            </HeroEntrance>

            {/* Primary Pill + Ghost Rounded Button */}
            <HeroEntrance delay={0.24}>
              <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
                <DematActionButton
                  label="Open Demat Account"
                  variant="pill"
                  className="px-7 sm:px-8 py-3.5 sm:py-4 text-[15px] sm:text-base w-full sm:w-auto"
                />
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-[14px] border border-[#e1e1e1] bg-[#ffffff]/80 backdrop-blur-xs px-7 sm:px-8 py-3.5 sm:py-4 text-[15px] sm:text-base font-medium text-[#030302] hover:bg-[#ffffff] hover:shadow-[var(--shadow-md)] craft-transition w-full sm:w-auto"
                >
                  <span>Talk to an Advisor</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </HeroEntrance>

            {/* Quick Phone Callback Bar */}
            <HeroEntrance delay={0.3}>
              <HeroPhoneCallback />
            </HeroEntrance>

            {/* Utility Notes */}
            <HeroEntrance delay={0.35}>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <span className="rounded-full bg-[#fde99b] px-4 py-1.5 text-xs font-semibold text-[#030302] shadow-[var(--shadow-subtle)]">
                  {siteConfig.brand.tagline}
                </span>
                <Link
                  href="/ipo-centre"
                  className="rounded-full bg-[#ffffff]/80 border border-[#e1e1e1] px-4 py-1.5 text-xs font-semibold text-[#0087ff] hover:bg-[#ffffff] craft-transition"
                >
                  Explore IPO Centre →
                </Link>
              </div>
            </HeroEntrance>
          </div>

          {/* Floating Scrapbook Journal Collage Card */}
          <HeroEntrance delay={0.36} y={32}>
            <HeroParallaxStage className="mt-14 md:mt-16 relative max-w-5xl mx-auto">
              <FloatingAmbient
                duration={6}
                amplitude={7}
                className="hidden md:block absolute -top-5 -left-6 w-52 h-36 -rotate-3 opacity-85"
              >
                <CollageSwatch color="mint" className="w-full h-full" />
              </FloatingAmbient>
              <FloatingAmbient
                duration={7}
                amplitude={8}
                className="hidden md:block absolute -bottom-5 -right-6 w-60 h-36 rotate-2 opacity-90"
              >
                <CollageSwatch color="marigold" className="w-full h-full" />
              </FloatingAmbient>

              <div className="relative rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] shadow-[var(--shadow-xl)] overflow-hidden">
                <div className="flex items-center justify-between px-6 py-3.5 border-b border-[#efefef] bg-[#f7f7f7]/80">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff4500]/75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#fde99b]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#9bd8a9]" />
                    <span className="ml-2 text-xs font-medium text-[#41413f]">
                      Three Arrows Legacy — Wealth Notebook
                    </span>
                  </div>
                  <span className="hidden sm:inline-block rounded-full bg-[#b8caf5]/55 px-3 py-0.5 text-[11px] font-semibold text-[#030302]">
                    Franchise Practice Overview
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#efefef]">
                  {[
                    {
                      badge: "01 / Primary Identity",
                      tint: "bg-[#9bd8a9]/45",
                      title: "Dedicated Three Arrows Legacy Desk",
                      copy: "Personalised relationship servicing, goal alignment, and structured portfolio reviews.",
                    },
                    {
                      badge: "02 / Franchise Platform",
                      tint: "bg-[#fde99b]/65",
                      title: "Backed by Nuvama Wealth Association",
                      copy: "Regulated broking, depository custody, and multi-asset execution infrastructure.",
                    },
                    {
                      badge: "03 / Clear Governance",
                      tint: "bg-[#b8caf5]/55",
                      title: "Verified Facts & Clear Disclosures",
                      copy: "Transparent fee schedules, strict SEBI compliance alignment, and documented investor rights.",
                    },
                  ].map((item) => (
                    <div key={item.badge} className="p-6 md:p-7">
                      <span
                        className={`inline-block rounded-full ${item.tint} px-3 py-1 text-[11px] font-semibold text-[#030302]`}
                      >
                        {item.badge}
                      </span>
                      <h2 className="mt-4 font-sans text-[19px] font-bold tracking-[-0.02em] text-[#030302]">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-[#41413f]">{item.copy}</p>
                    </div>
                  ))}
                </div>
              </div>
            </HeroParallaxStage>
          </HeroEntrance>
        </div>

        {/* Organic Torn Paper Edge into Canvas (#fff3e7) */}
        <TornPaperEdge fill="#fff3e7" />
      </section>

      {/* 2. GENTLE CAPABILITIES MARQUEE */}
      <div className="py-4 border-b border-[#e1e1e1]/70 bg-[#fff3e7] overflow-hidden">
        <div className="craft-marquee-track items-center gap-8">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-8 shrink-0 pr-8">
              {[
                "Three Directions. One Vision.",
                "Building Wealth. Creating Legacies.",
                "Equity & Stock Trading",
                "Mutual Funds & SIPs",
                "Live NSE & BSE IPO Centre",
                "PMS & Alternative Investments",
                "Fixed Income & Corporate Bonds",
                "Nuvama Wealth – Franchise Partner",
              ].map((phrase, pIdx) => (
                <span
                  key={phrase}
                  className="text-sm md:text-base font-medium tracking-tight text-[#41413f] flex items-center gap-6 whitespace-nowrap"
                >
                  <span>{phrase}</span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      pIdx % 3 === 0
                        ? "bg-[#9bd8a9]"
                        : pIdx % 3 === 1
                        ? "bg-[#fde99b]"
                        : "bg-[#b8caf5]"
                    }`}
                    aria-hidden="true"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. LIVE MARKET OVERVIEW */}
      <section className="py-16 md:py-24">
        <Reveal>
          <MarketTicker />
        </Reveal>
      </section>

      {/* 4. BRAND STORY + 5-COLUMN FEATURE STRIP + 3 COLLAGE PILLARS */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <Reveal blur>
            <div className="max-w-3xl mx-auto text-center">
              <div className="mx-auto mb-5 w-28 h-28 rounded-[24px] bg-[#ffffff] border border-[#e1e1e1] p-3 shadow-[var(--shadow-md)] flex items-center justify-center">
                <Image
                  src="/images/three-arrows-logo.png"
                  alt="Three Arrows Legacy — Three Directions. One Vision."
                  width={160}
                  height={160}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="inline-block rounded-full bg-[#9bd8a9]/55 px-3.5 py-1 text-xs font-semibold text-[#030302]">
                About Three Arrows Legacy
              </span>
              <h2 className="mt-4 craft-heading text-[#030302]">
                Personalised wealth discipline, built for generational continuity.
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-[#41413f]">
                As an independent franchise partner associated with Nuvama Wealth, Three Arrows
                Legacy bridges institutional-grade capital market access with patient,
                human-centred financial planning.
              </p>
              <Link
                href="/about"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0087ff] hover:underline underline-offset-4"
              >
                Read our story →
              </Link>
            </div>
          </Reveal>

          {/* 6-Column Clean Icon & Label Grid */}
          <StaggerGroup className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              {
                icon: TrendingUp,
                label: "Equities",
                href: "/services/equity-stock-trading",
                bg: "bg-[#9bd8a9]/40",
              },
              {
                icon: PieChart,
                label: "Mutual Funds",
                href: "/services/mutual-funds-sips",
                bg: "bg-[#fde99b]/60",
              },
              {
                icon: Rocket,
                label: "IPO Centre",
                href: "/ipo-centre",
                bg: "bg-[#b8caf5]/50",
              },
              {
                icon: Landmark,
                label: "FDs & Bonds",
                href: "/services/corporate-fixed-deposits",
                bg: "bg-[#9ed4ef]/45",
              },
              {
                icon: ShieldCheck,
                label: "Insurance & Demat",
                href: "/services/term-life-insurance",
                bg: "bg-[#9bd8a9]/40",
              },
              {
                icon: Briefcase,
                label: "PMS & Wealth",
                href: "/services/wealth-management",
                bg: "bg-[#fde99b]/55",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.label} hoverLift>
                  <Link
                    href={item.href}
                    className="group rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-5 flex flex-col items-center text-center shadow-[var(--shadow-md-2)] hover:shadow-[var(--shadow-xl)] craft-transition h-full"
                  >
                    <div
                      className={`w-12 h-12 rounded-[14px] ${item.bg} flex items-center justify-center text-[#030302] transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <span className="mt-3 text-[16px] font-medium text-[#030302] group-hover:text-[#0087ff] craft-transition">
                      {item.label}
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* 3 Collage Jump Cards */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                tag: "Pillar 01",
                swatch: "mint" as const,
                tape: "marigold" as const,
                title: "Capital Markets & Demat",
                description:
                  "Direct NSE & BSE equity execution, Demat custody, paper-to-Demat share conversion, and primary IPO access.",
                href: "/services/physical-to-demat",
                cta: "Explore Markets & Demat",
              },
              {
                tag: "Pillar 02",
                swatch: "marigold" as const,
                tape: "mint" as const,
                title: "Managed Portfolios & SIPs",
                description:
                  "Goal-based Mutual Funds, disciplined SIPs, and high-conviction Portfolio Management Services (PMS).",
                href: "/services/mutual-funds-sips",
                cta: "Explore Managed Wealth",
              },
              {
                tag: "Pillar 03",
                swatch: "periwinkle" as const,
                tape: "periwinkle" as const,
                title: "FDs, Insurance & Planning",
                description:
                  "Corporate FDs, sovereign & corporate bonds, life & health insurance, pension & child education plans, and legacy planning.",
                href: "/services/corporate-fixed-deposits",
                cta: "Explore Protection & FDs",
              },
            ].map((card, i) => (
              <Reveal key={card.tag} delayMs={i * 95}>
                <ParallaxLayer offset={i === 1 ? 26 : 14} className="relative h-full pt-3">
                  <CollageSwatch
                    color={card.swatch}
                    className="absolute inset-x-3 top-5 bottom-0 -rotate-1 opacity-75"
                  />
                  <Link
                    href={card.href}
                    className="group relative flex flex-col justify-between h-full rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-7 shadow-[var(--shadow-xl)] hover:-translate-y-1.5 hover:shadow-2xl craft-transition"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-[#f7f7f7] border border-[#e1e1e1] px-3 py-1 text-xs font-semibold text-[#030302]">
                          {card.tag}
                        </span>
                        <PaperTape color={card.tape} className="-rotate-3" />
                      </div>
                      <h3 className="mt-5 text-[21px] font-bold text-[#030302]">{card.title}</h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[#41413f]">
                        {card.description}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0087ff] group-hover:underline underline-offset-4">
                      <span>{card.cta}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </ParallaxLayer>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FINANCIAL SERVICES OVERVIEW (18 Authorised Services Explorer) */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <Reveal>
            <div className="max-w-3xl mb-10">
              <span className="inline-block rounded-full bg-[#fde99b] px-3.5 py-1 text-xs font-semibold text-[#030302]">
                Financial Services Overview
              </span>
              <h2 className="mt-3 craft-heading text-[#030302]">
                Every core wealth capability under one trusted roof.
              </h2>
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <ServicesExplorerStage />
          </Reveal>
        </div>
      </section>

      {/* 6. FEATURED INVESTMENT SOLUTIONS */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-block rounded-full bg-[#b8caf5]/65 px-3.5 py-1 text-xs font-semibold text-[#030302]">
                  Featured Investment Solutions
                </span>
                <h2 className="mt-3 craft-heading text-[#030302]">
                  Tailored strategies across market cycles.
                </h2>
              </div>
              {false && (
                <Link
                  href="/pricing"
                  className="text-sm font-semibold text-[#0087ff] hover:underline underline-offset-4 shrink-0"
                >
                  View Pricing &amp; Brokerage →
                </Link>
              )}
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <FeaturedSolutionsTabs />
          </Reveal>
        </div>
      </section>

      {/* 7. IPO SPOTLIGHT */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <Reveal>
            <IpoSpotlight />
          </Reveal>
        </div>
      </section>

      {/* 8. WHY CHOOSE THREE ARROWS LEGACY + EDITORIAL QUOTE */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <span className="inline-block rounded-full bg-[#9bd8a9]/55 px-3.5 py-1 text-xs font-semibold text-[#030302]">
                Why Three Arrows Legacy
              </span>
              <h2 className="mt-3 craft-heading text-[#030302]">
                Built on clarity, discipline, and enduring accountability.
              </h2>
            </div>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Compass,
                bg: "bg-[#9bd8a9]/45",
                title: "Goal-First Advisory",
                desc: "Every recommendation starts with your horizon, liquidity needs, and risk comfort—never product quotas.",
              },
              {
                icon: Landmark,
                bg: "bg-[#fde99b]/65",
                title: "Institutional Platform",
                desc: "Seamless access to Nuvama Wealth's research, depository custody, and multi-asset execution rails.",
              },
              {
                icon: ShieldCheck,
                bg: "bg-[#b8caf5]/55",
                title: "Compliance & Transparency",
                desc: "Clear disclosure of product risks, fee schedules, and direct regulated settlement channels.",
              },
              {
                icon: Users,
                bg: "bg-[#9ed4ef]/55",
                title: "Dedicated Servicing",
                desc: "Real human support for KYC updates, corporate actions, SIP modifications, and quarterly reviews.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem
                  key={item.title}
                  hoverLift
                  className="rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-7 shadow-[var(--shadow-md-2)] hover:shadow-[var(--shadow-xl)] craft-transition"
                >
                  <div
                    className={`w-11 h-11 rounded-[14px] ${item.bg} flex items-center justify-center text-[#030302]`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#030302]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#41413f]">{item.desc}</p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Literary Serif Editorial Statement */}
          <Reveal delayMs={100}>
            <div className="mt-12 sm:mt-14 max-w-4xl mx-auto rounded-[20px] sm:rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 sm:p-8 md:p-12 shadow-[var(--shadow-xl)] text-center relative">
              <PaperTape color="marigold" className="mb-4" />
              <blockquote className="font-serif-display italic text-[20px] sm:text-[28px] md:text-[30px] leading-[1.35] tracking-[-0.02em] text-[#030302]">
                &ldquo;{siteConfig.brand.heroSupportingText}&rdquo;
              </blockquote>
              <div className="mt-6 inline-flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-[#ffffff] border border-[#e1e1e1] p-1 flex items-center justify-center shadow-xs">
                  <Image
                    src="/images/three-arrows-mark.png"
                    alt="Three Arrows Legacy"
                    width={28}
                    height={28}
                    className="w-full h-full object-contain"
                  />
                </span>
                <span className="text-sm font-medium text-[#41413f]">
                  Three Arrows Legacy • {siteConfig.brand.partnerAssociation}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8B. CLIENT TESTIMONIALS BENTO GRID (TIMELINE BLUR REVEAL) */}
      <ClientFeedback items={testimonials} />

      {/* 9. OUR ASSOCIATION WITH NUVAMA WEALTH */}
      <section className="py-12 md:py-24">
        <div className="craft-shell">
          <Reveal>
            <div className="relative rounded-[20px] sm:rounded-[24px] bg-[#030302] text-[#ffffff] p-5 sm:p-8 md:p-12 shadow-[var(--shadow-xl)] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center relative z-10">
                <div className="lg:col-span-7">
                  <span className="inline-block rounded-full bg-[#9bd8a9]/20 border border-[#9bd8a9]/40 px-3.5 py-1 text-xs font-semibold text-[#9bd8a9]">
                    Strategic Franchise Association
                  </span>
                  <h2 className="mt-4 craft-heading text-[#ffffff]">
                    Our Association with Nuvama Wealth
                  </h2>
                  <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] leading-relaxed text-[#bebbba] max-w-2xl">
                    Three Arrows Legacy operates as an associated franchise partner of Nuvama
                    Wealth. This structure gives our clients the best of two worlds: Nuvama
                    Wealth&apos;s established broking, Demat, and investment product infrastructure
                    paired with Three Arrows Legacy&apos;s boutique, relationship-driven local
                    advisory.
                  </p>
                  <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
                    <Link
                      href="/about"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fde99b] text-[#030302] px-6 py-3.5 text-sm font-semibold hover:bg-[#9bd8a9] craft-transition w-full sm:w-auto"
                    >
                      <span>Understand Our Partnership</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/regulatory"
                      className="inline-flex items-center justify-center gap-2 rounded-[14px] border border-[#ffffff]/25 text-[#ffffff] px-6 py-3.5 text-sm font-medium hover:bg-[#ffffff]/10 craft-transition w-full sm:w-auto"
                    >
                      <span>Regulatory Disclosures</span>
                    </Link>
                  </div>
                </div>

                <StaggerGroup className="lg:col-span-5 grid grid-cols-1 gap-3.5">
                  {[
                    {
                      role: "Three Arrows Legacy (Primary Brand)",
                      badgeColor: "text-[#fde99b]",
                      text: "Client relationship ownership, financial goal discovery, local KYC assistance, and ongoing portfolio reviews.",
                    },
                    {
                      role: "Nuvama Wealth (Franchise Partner Platform)",
                      badgeColor: "text-[#9bd8a9]",
                      text: "Principal trading & depository infrastructure, clearing & settlement, research reports, and multi-asset execution.",
                    },
                    {
                      role: "Clear Boundary",
                      badgeColor: "text-[#b8caf5]",
                      text: "Three Arrows Legacy is an independent franchise partner website and not the official corporate website of Nuvama Wealth.",
                    },
                  ].map((block) => (
                    <StaggerItem
                      key={block.role}
                      className="rounded-[16px] border border-[#ffffff]/15 bg-[#41413f]/25 p-5 flex items-start gap-3.5"
                    >
                      <Building
                        className={`w-4 h-4 ${block.badgeColor} shrink-0 mt-1`}
                        aria-hidden="true"
                      />
                      <div>
                        <p className={`text-xs font-semibold uppercase tracking-wide ${block.badgeColor}`}>
                          {block.role}
                        </p>
                        <p className="mt-1.5 text-sm leading-6 text-[#ffffff]/85">{block.text}</p>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. HOW IT WORKS */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <Reveal>
            <div className="max-w-3xl mb-10">
              <span className="inline-block rounded-full bg-[#fde99b] px-3.5 py-1 text-xs font-semibold text-[#030302]">
                How It Works
              </span>
              <h2 className="mt-3 craft-heading text-[#030302]">
                Four deliberate steps from discovery to compounding.
              </h2>
            </div>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "Step 01",
                tint: "bg-[#9bd8a9]/45",
                title: "Discovery Consultation",
                desc: "Share your financial goals, liquidity timelines, and existing holdings with a Three Arrows Legacy advisor.",
              },
              {
                step: "Step 02",
                tint: "bg-[#fde99b]/65",
                title: "Seamless KYC & Account Setup",
                desc: "Complete guided 2-in-1 Demat & Trading onboarding via official Nuvama Wealth franchise KYC workflows.",
              },
              {
                step: "Step 03",
                tint: "bg-[#b8caf5]/55",
                title: "Structured Allocation",
                desc: "Deploy capital thoughtfully across equities, SIPs, IPOs, fixed income, or HNI mandates aligned to your plan.",
              },
              {
                step: "Step 04",
                tint: "bg-[#9ed4ef]/55",
                title: "Ongoing Review & Rebalancing",
                desc: "Track performance with consolidated reporting and disciplined quarterly portfolio recalibration.",
              },
            ].map((item) => (
              <StaggerItem
                key={item.step}
                hoverLift
                className="rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-6 shadow-[var(--shadow-md-2)] hover:shadow-[var(--shadow-xl)] craft-transition flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`rounded-full ${item.tint} px-3 py-1 text-xs font-semibold text-[#030302] inline-block`}
                  >
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#030302]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#41413f]">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 11. FAQS */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal direction="right" className="lg:col-span-4">
              <span className="inline-block rounded-full bg-[#b8caf5]/65 px-3.5 py-1 text-xs font-semibold text-[#030302]">
                Frequently Asked Questions
              </span>
              <h2 className="mt-3 craft-heading-sm text-[#030302]">
                Clear answers before you invest.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#41413f]">
                Have questions on Demat onboarding, brokerage clarity, IPOs, or regulatory safety?
              </p>
              <Link
                href="/faqs"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#e1e1e1] bg-[#ffffff] px-5 py-2.5 text-sm font-medium text-[#030302] shadow-[var(--shadow-sm)] hover:bg-[#efefef] craft-transition"
              >
                View All FAQs →
              </Link>
            </Reveal>
            <Reveal delayMs={90} className="lg:col-span-8 rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-8 shadow-[var(--shadow-xl)]">
              <FaqAccordion items={homeFaqs} defaultOpenFirst />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA COLLAGE BAND */}
      <section className="py-12 md:py-20">
        <div className="craft-shell">
          <Reveal>
            <div className="relative max-w-5xl mx-auto">
              <FloatingAmbient
                duration={7}
                amplitude={4}
                className="hidden sm:block absolute -inset-3 rotate-1 opacity-75"
              >
                <CollageSwatch color="mint" className="w-full h-full" />
              </FloatingAmbient>
              <div className="relative rounded-[20px] sm:rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 sm:p-8 md:p-14 text-center shadow-[var(--shadow-xl)]">
                <span className="inline-block rounded-full bg-[#fde99b] px-4 py-1 text-xs font-semibold text-[#030302]">
                  {siteConfig.brand.tagline}
                </span>
                <h2 className="mt-4 craft-heading-lg text-[#030302]">
                  Ready to build a disciplined long-term portfolio?
                </h2>
                <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] text-[#41413f] max-w-2xl mx-auto leading-relaxed">
                  Open your Demat &amp; Trading account through our Nuvama Wealth franchise
                  onboarding or speak directly with a Three Arrows Legacy advisor.
                </p>
                <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                  <DematActionButton label="Open Demat Account" variant="pill" className="w-full sm:w-auto" />
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-[14px] border border-[#e1e1e1] bg-[#f7f7f7] px-7 py-3.5 text-[15px] font-medium text-[#030302] hover:bg-[#efefef] hover:shadow-[var(--shadow-sm)] craft-transition w-full sm:w-auto"
                  >
                    <span>Talk to an Advisor</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
