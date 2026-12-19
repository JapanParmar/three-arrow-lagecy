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
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import {
  CollageSwatch,
  PaperTape,
  TornPaperEdge,
} from "@/components/ScrapbookElements";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { HeroCanvasField } from "@/components/motion/HeroCanvasField";
import { Magnetic } from "@/components/motion/Magnetic";
import {
  MethodologyTrack,
  PillarParallaxDeck,
  ScrubbedQuote,
} from "@/components/motion/ScrollNarrative";
import { SplitText } from "@/components/motion/SplitText";
import { TiltCard } from "@/components/motion/TiltCard";
import ClientFeedback from "@/components/ui/testimonial";
import { siteConfig } from "@/config/siteConfig";
import { faqs } from "@/data/faqs";

export default function HomePage() {
  const homeFaqs = faqs.slice(0, 5);

  return (
    <div className="bg-[#fff3e7]">
      {/* 1. FULL-BLEED SKY HERO WITH INTERACTIVE VECTOR FIELD & SCRAPBOOK COLLAGE */}
      <section className="relative bg-craft-hero pt-24 sm:pt-28 md:pt-32 overflow-hidden">
        <HeroCanvasField variant="sky" />
        <AmbientHeroOrbs />
        <div className="craft-shell pb-12 sm:pb-16 md:pb-24 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Soft Paper Badge + Three Arrows Logo Crest */}
            <HeroEntrance delay={0.05}>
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

            {/* Kinetic Split-Text Hero Headline in UntitledSerifFont (Lora) */}
            <SplitText
              as="h1"
              text={siteConfig.brand.heroHeadline}
              mode="words"
              trigger="mount"
              delay={0.14}
              stagger={0.065}
              highlightWords={["Wealth.", "Legacy."]}
              highlightClassName="italic text-[#030302]"
              className="mt-7 craft-display text-[#030302]"
            />

            {/* Supporting Copy */}
            <HeroEntrance delay={0.28}>
              <p className="mt-6 max-w-2xl mx-auto text-[17px] sm:text-[19px] leading-relaxed text-[#41413f]">
                {siteConfig.brand.heroSupportingText}
              </p>
            </HeroEntrance>

            {/* Magnetic Primary Pill + Ghost Rounded Button */}
            <HeroEntrance delay={0.36}>
              <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
                <DematActionButton
                  label="Open Demat Account"
                  variant="pill"
                  celebrate
                  className="px-7 sm:px-8 py-3.5 sm:py-4 text-[15px] sm:text-base w-full sm:w-auto"
                />
                <Magnetic strength={0.22} cursorLabel="Chat →">
                  <Link
                    href="/contact"
                    className="tal-magnetic-btn group inline-flex items-center justify-center gap-2 rounded-[14px] border border-[#e1e1e1] bg-[#ffffff]/85 backdrop-blur-xs px-7 sm:px-8 py-3.5 sm:py-4 text-[15px] sm:text-base font-medium text-[#030302] hover:bg-[#ffffff] hover:shadow-[var(--shadow-md)] craft-transition w-full sm:w-auto"
                  >
                    <span className="relative z-10">Talk to an Advisor</span>
                    <ArrowRight
                      className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </Magnetic>
              </div>
            </HeroEntrance>

            {/* Quick Phone Callback Bar */}
            <HeroEntrance delay={0.42}>
              <HeroPhoneCallback />
            </HeroEntrance>

            {/* Utility Notes */}
            <HeroEntrance delay={0.48}>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <span className="rounded-full bg-[#fde99b] px-4 py-1.5 text-xs font-semibold text-[#030302] shadow-[var(--shadow-subtle)]">
                  {siteConfig.brand.tagline}
                </span>
                <Magnetic strength={0.18}>
                  <Link
                    href="/ipo-centre"
                    className="rounded-full bg-[#ffffff]/85 border border-[#e1e1e1] px-4 py-1.5 text-xs font-semibold text-[#0087ff] hover:bg-[#ffffff] hover:shadow-[var(--shadow-subtle)] craft-transition"
                  >
                    Explore IPO Centre →
                  </Link>
                </Magnetic>
              </div>
            </HeroEntrance>
          </div>

          {/* Floating 3D Perspective Scrapbook Journal Collage Card */}
          <HeroEntrance delay={0.5} y={34}>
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

              <TiltCard
                maxTilt={2.5}
                glare
                className="relative rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] shadow-[var(--shadow-xl)] overflow-hidden"
              >
                <div className="relative z-10 flex items-center justify-between px-6 py-3.5 border-b border-[#efefef] bg-[#f7f7f7]/80">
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

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#efefef]">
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
                    <div
                      key={item.badge}
                      className="p-6 md:p-7 hover:bg-[#fff3e7]/40 transition-colors duration-300"
                    >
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
              </TiltCard>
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

      {/* 3. LIVE MARKET OVERVIEW (Paper-Unfold Clip Reveal) */}
      <section className="py-16 md:py-24">
        <ClipReveal variant="paper-unfold">
          <MarketTicker />
        </ClipReveal>
      </section>

      {/* 4. BRAND STORY + 6-COLUMN FEATURE STRIP + 3 COLLAGE PILLARS */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <div className="max-w-3xl mx-auto text-center">
            <ClipReveal variant="iris" className="mx-auto mb-5 w-28 h-28 rounded-[24px]">
              <div className="w-28 h-28 rounded-[24px] bg-[#ffffff] border border-[#e1e1e1] p-3 shadow-[var(--shadow-md)] flex items-center justify-center">
                <Image
                  src="/images/three-arrows-logo.png"
                  alt="Three Arrows Legacy — Three Directions. One Vision."
                  width={160}
                  height={160}
                  className="w-full h-full object-contain"
                />
              </div>
            </ClipReveal>
            <Reveal>
              <span className="inline-block rounded-full bg-[#9bd8a9]/55 px-3.5 py-1 text-xs font-semibold text-[#030302]">
                About Three Arrows Legacy
              </span>
            </Reveal>
            <SplitText
              as="h2"
              text="Personalised wealth discipline, built for generational continuity."
              highlightWords={["generational", "continuity."]}
              className="mt-4 craft-heading text-[#030302]"
            />
            <Reveal delayMs={100}>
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
            </Reveal>
          </div>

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
                  <TiltCard maxTilt={6} cursorLabel="View" className="rounded-[20px]">
                    <Link
                      href={item.href}
                      className="group relative z-10 rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-5 flex flex-col items-center text-center shadow-[var(--shadow-md-2)] hover:shadow-[var(--shadow-xl)] craft-transition h-full"
                    >
                      <div
                        className={`w-12 h-12 rounded-[14px] ${item.bg} flex items-center justify-center text-[#030302] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
                      >
                        <Icon className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <span className="mt-3 text-[16px] font-medium text-[#030302] group-hover:text-[#0087ff] craft-transition">
                        {item.label}
                      </span>
                    </Link>
                  </TiltCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* 3 Collage Jump Cards with GSAP Differential Scroll Parallax & Fanning Swatches */}
          <PillarParallaxDeck className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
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
            ].map((card) => (
              <div key={card.tag} data-pillar-card className="relative h-full pt-3">
                <div
                  data-pillar-swatch
                  className="pointer-events-none absolute inset-x-3 top-5 bottom-0 opacity-75"
                >
                  <CollageSwatch color={card.swatch} className="w-full h-full" />
                </div>
                <TiltCard maxTilt={4.5} cursorLabel="Explore ↗" className="rounded-[24px]">
                  <Link
                    href={card.href}
                    className="group relative z-10 flex flex-col justify-between h-full rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-7 shadow-[var(--shadow-xl)] hover:shadow-2xl craft-transition"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-[#f7f7f7] border border-[#e1e1e1] px-3 py-1 text-xs font-semibold text-[#030302]">
                          {card.tag}
                        </span>
                        <PaperTape color={card.tape} className="-rotate-3 group-hover:rotate-0 transition-transform duration-300" />
                      </div>
                      <h3 className="mt-5 text-[21px] font-bold text-[#030302]">{card.title}</h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[#41413f]">
                        {card.description}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0087ff] group-hover:underline underline-offset-4">
                      <span>{card.cta}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                    </span>
                  </Link>
                </TiltCard>
              </div>
            ))}
          </PillarParallaxDeck>
        </div>
      </section>

      {/* 5. FINANCIAL SERVICES OVERVIEW (18 Authorised Services Explorer) */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <div className="max-w-3xl mb-10">
            <Reveal>
              <span className="inline-block rounded-full bg-[#fde99b] px-3.5 py-1 text-xs font-semibold text-[#030302]">
                Financial Services Overview
              </span>
            </Reveal>
            <SplitText
              as="h2"
              text="Every core wealth capability under one trusted roof."
              highlightWords={["trusted", "roof."]}
              className="mt-3 craft-heading text-[#030302]"
            />
          </div>
          <Reveal delayMs={80}>
            <ServicesExplorerStage />
          </Reveal>
        </div>
      </section>

      {/* 6. FEATURED INVESTMENT SOLUTIONS */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <Reveal>
                <span className="inline-block rounded-full bg-[#b8caf5]/65 px-3.5 py-1 text-xs font-semibold text-[#030302]">
                  Featured Investment Solutions
                </span>
              </Reveal>
              <SplitText
                as="h2"
                text="Tailored strategies across market cycles."
                highlightWords={["market", "cycles."]}
                className="mt-3 craft-heading text-[#030302]"
              />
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
          <Reveal delayMs={80}>
            <FeaturedSolutionsTabs />
          </Reveal>
        </div>
      </section>

      {/* 7. IPO SPOTLIGHT */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <ClipReveal variant="curtain-up">
            <IpoSpotlight />
          </ClipReveal>
        </div>
      </section>

      {/* 8. WHY CHOOSE THREE ARROWS LEGACY + SCROLL-SCRUBBED EDITORIAL QUOTE */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <Reveal>
              <span className="inline-block rounded-full bg-[#9bd8a9]/55 px-3.5 py-1 text-xs font-semibold text-[#030302]">
                Why Three Arrows Legacy
              </span>
            </Reveal>
            <SplitText
              as="h2"
              text="Built on clarity, discipline, and enduring accountability."
              highlightWords={["clarity,", "discipline,"]}
              className="mt-3 craft-heading text-[#030302]"
            />
          </div>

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
                <StaggerItem key={item.title} className="h-full">
                  <TiltCard
                    maxTilt={5}
                    className="rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-7 shadow-[var(--shadow-md-2)] hover:shadow-[var(--shadow-xl)] craft-transition h-full"
                  >
                    <div className="relative z-10">
                      <div
                        className={`w-11 h-11 rounded-[14px] ${item.bg} flex items-center justify-center text-[#030302]`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-[#030302]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-[#41413f]">{item.desc}</p>
                    </div>
                  </TiltCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Scroll-Scrubbed Literary Serif Editorial Statement */}
          <div className="mt-12 sm:mt-14 max-w-4xl mx-auto rounded-[20px] sm:rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 sm:p-8 md:p-12 shadow-[var(--shadow-xl)] text-center relative">
            <PaperTape color="marigold" className="mb-4" />
            <ScrubbedQuote
              text={siteConfig.brand.heroSupportingText}
              className="font-serif-display italic text-[20px] sm:text-[28px] md:text-[30px] leading-[1.35] tracking-[-0.02em] text-[#030302]"
            />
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
        </div>
      </section>

      {/* 8B. CLIENT TESTIMONIALS BENTO GRID (3D TILT + BLUR REVEAL) */}
      <ClientFeedback />

      {/* 9. OUR ASSOCIATION WITH NUVAMA WEALTH (DARK CANVAS WITH VECTOR TRAJECTORIES) */}
      <section className="py-12 md:py-24">
        <div className="craft-shell">
          <ClipReveal variant="curtain-up">
            <div className="relative rounded-[20px] sm:rounded-[24px] bg-[#030302] text-[#ffffff] p-5 sm:p-8 md:p-12 shadow-[var(--shadow-xl)] overflow-hidden">
              <HeroCanvasField variant="dark" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center relative z-10">
                <div className="lg:col-span-7">
                  <span className="inline-block rounded-full bg-[#9bd8a9]/20 border border-[#9bd8a9]/40 px-3.5 py-1 text-xs font-semibold text-[#9bd8a9]">
                    Strategic Franchise Association
                  </span>
                  <SplitText
                    as="h2"
                    text="Our Association with Nuvama Wealth"
                    highlightWords={["Nuvama", "Wealth"]}
                    highlightClassName="italic text-[#fde99b]"
                    className="mt-4 craft-heading text-[#ffffff]"
                  />
                  <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] leading-relaxed text-[#bebbba] max-w-2xl">
                    Three Arrows Legacy operates as an associated franchise partner of Nuvama
                    Wealth. This structure gives our clients the best of two worlds: Nuvama
                    Wealth&apos;s established broking, Demat, and investment product infrastructure
                    paired with Three Arrows Legacy&apos;s boutique, relationship-driven local
                    advisory.
                  </p>
                  <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
                    <Magnetic strength={0.22} cursorLabel="About ↗">
                      <Link
                        href="/about"
                        className="tal-magnetic-btn group inline-flex items-center justify-center gap-2 rounded-full bg-[#fde99b] text-[#030302] px-6 py-3.5 text-sm font-semibold hover:bg-[#9bd8a9] craft-transition w-full sm:w-auto"
                      >
                        <span className="relative z-10">Understand Our Partnership</span>
                        <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Magnetic>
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
                    <StaggerItem key={block.role}>
                      <TiltCard
                        dark
                        maxTilt={4}
                        className="rounded-[16px] border border-[#ffffff]/15 bg-[#41413f]/30 backdrop-blur-xs p-5 flex items-start gap-3.5"
                      >
                        <Building
                          className={`w-4 h-4 ${block.badgeColor} shrink-0 mt-1 relative z-10`}
                          aria-hidden="true"
                        />
                        <div className="relative z-10">
                          <p
                            className={`text-xs font-semibold uppercase tracking-wide ${block.badgeColor}`}
                          >
                            {block.role}
                          </p>
                          <p className="mt-1.5 text-sm leading-6 text-[#ffffff]/85">
                            {block.text}
                          </p>
                        </div>
                      </TiltCard>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            </div>
          </ClipReveal>
        </div>
      </section>

      {/* 10. HOW IT WORKS (GSAP SCROLL-SCRUBBED PROGRESS RAIL) */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <div className="max-w-3xl mb-10">
            <Reveal>
              <span className="inline-block rounded-full bg-[#fde99b] px-3.5 py-1 text-xs font-semibold text-[#030302]">
                How It Works
              </span>
            </Reveal>
            <SplitText
              as="h2"
              text="Four deliberate steps from discovery to compounding."
              highlightWords={["discovery", "compounding."]}
              className="mt-3 craft-heading text-[#030302]"
            />
          </div>

          <MethodologyTrack
            steps={[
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
            ]}
          />
        </div>
      </section>

      {/* 11. FAQS */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <Reveal direction="right">
                <span className="inline-block rounded-full bg-[#b8caf5]/65 px-3.5 py-1 text-xs font-semibold text-[#030302]">
                  Frequently Asked Questions
                </span>
              </Reveal>
              <SplitText
                as="h2"
                text="Clear answers before you invest."
                className="mt-3 craft-heading-sm text-[#030302]"
              />
              <Reveal delayMs={80}>
                <p className="mt-3 text-[15px] leading-relaxed text-[#41413f]">
                  Have questions on Demat onboarding, brokerage clarity, IPOs, or regulatory safety?
                </p>
                <Magnetic strength={0.18} className="mt-6">
                  <Link
                    href="/faqs"
                    className="inline-flex items-center gap-2 rounded-full border border-[#e1e1e1] bg-[#ffffff] px-5 py-2.5 text-sm font-medium text-[#030302] shadow-[var(--shadow-sm)] hover:bg-[#fde99b]/45 craft-transition"
                  >
                    View All FAQs →
                  </Link>
                </Magnetic>
              </Reveal>
            </div>
            <ClipReveal
              variant="curtain-up"
              className="lg:col-span-8 rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-8 shadow-[var(--shadow-xl)]"
            >
              <FaqAccordion items={homeFaqs} defaultOpenFirst />
            </ClipReveal>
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
              <TiltCard
                maxTilt={2.5}
                glare
                className="relative rounded-[20px] sm:rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 sm:p-8 md:p-14 text-center shadow-[var(--shadow-xl)]"
              >
                <div className="relative z-10">
                  <span className="inline-block rounded-full bg-[#fde99b] px-4 py-1 text-xs font-semibold text-[#030302]">
                    {siteConfig.brand.tagline}
                  </span>
                  <SplitText
                    as="h2"
                    text="Ready to build a disciplined long-term portfolio?"
                    highlightWords={["long-term", "portfolio?"]}
                    className="mt-4 craft-heading-lg text-[#030302]"
                  />
                  <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] text-[#41413f] max-w-2xl mx-auto leading-relaxed">
                    Open your Demat &amp; Trading account through our Nuvama Wealth franchise
                    onboarding or speak directly with a Three Arrows Legacy advisor.
                  </p>
                  <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                    <DematActionButton
                      label="Open Demat Account"
                      variant="pill"
                      celebrate
                      className="w-full sm:w-auto"
                    />
                    <Magnetic strength={0.22} cursorLabel="Advisor →">
                      <Link
                        href="/contact"
                        className="tal-magnetic-btn group inline-flex items-center justify-center gap-2 rounded-[14px] border border-[#e1e1e1] bg-[#f7f7f7] px-7 py-3.5 text-[15px] font-medium text-[#030302] hover:bg-[#efefef] hover:shadow-[var(--shadow-sm)] craft-transition w-full sm:w-auto"
                      >
                        <span className="relative z-10">Talk to an Advisor</span>
                        <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Magnetic>
                  </div>
                </div>
              </TiltCard>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
