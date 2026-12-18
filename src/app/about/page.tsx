import type { Metadata } from "next";
import { ArrowRight, Award, Compass, Handshake, ShieldCheck, Target, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DematActionButton } from "@/components/DematActionButton";
import { HeroEntrance, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import { CollageSwatch, TornPaperEdge } from "@/components/ScrapbookElements";
import { siteConfig } from "@/config/siteConfig";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Three Arrows Legacy — our story, wealth philosophy, governance standards, and franchise association with Nuvama Wealth.",
  path: "/about",
  keywords: ["About Three Arrows Legacy", "Nuvama Wealth Franchise Partner", "Wealth Advisory India"],
});

export default function AboutPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <div className="bg-[#fff3e7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      {/* Page Hero */}
      <section className="bg-craft-hero pt-28 md:pt-32 overflow-hidden">
        <div className="craft-shell pb-14 md:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 max-w-4xl">
            <HeroEntrance delay={0}>
              <span className="inline-block rounded-full bg-[#ffffff]/85 border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
                About Three Arrows Legacy
              </span>
            </HeroEntrance>
            <HeroEntrance delay={0.08}>
              <h1 className="mt-4 craft-heading-lg text-[#030302]">
                Trusted guidance for building wealth and securing lasting legacies.
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.16}>
              <p className="mt-5 text-[18px] leading-relaxed text-[#41413f] max-w-2xl">
                Three Arrows Legacy is a dedicated financial services partner offering structured
                investment solutions, wealth management, and long-term financial planning in
                association with Nuvama Wealth.
              </p>
            </HeroEntrance>
          </div>
          <HeroEntrance delay={0.22} className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-[28px] bg-[#ffffff] border border-[#e1e1e1] p-5 shadow-[var(--shadow-xl)] flex items-center justify-center">
              <Image
                src="/images/three-arrows-logo.png"
                alt="Three Arrows Legacy Logo"
                width={240}
                height={240}
                className="w-full h-full object-contain"
              />
            </div>
          </HeroEntrance>
        </div>
        <TornPaperEdge fill="#fff3e7" />
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <Reveal className="craft-shell">
          <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-8 md:p-12 shadow-[var(--shadow-xl)] grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <span className="inline-block rounded-full bg-[#9bd8a9]/55 px-3 py-1 text-xs font-semibold text-[#030302]">
                01 / Our Story
              </span>
              <h2 className="mt-3 craft-heading-sm text-[#030302]">
                Why Three Arrow Legacy Exists
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-base leading-7 text-[#41413f]">
              <p>
                Investors today face no shortage of apps, tips, and fragmented financial products—yet
                many families still lack a coherent, long-term plan that ties their daily savings,
                market participation, tax efficiency, and family protection together.
              </p>
              <p>
                Three Arrow Legacy was founded around three enduring pillars represented by our
                name: <strong className="text-[#030302]">Clarity of Direction</strong>,{" "}
                <strong className="text-[#030302]">Disciplined Execution</strong>, and{" "}
                <strong className="text-[#030302]">Intergenerational Continuity</strong>. Rather than
                chasing short-term market noise, we walk beside individuals, professionals, and
                business families across market cycles.
              </p>
              <p>
                By associating with <strong className="text-[#030302]">Nuvama Wealth</strong> as a
                Franchise Partner, we pair local relationship accountability with institutional-grade
                research, Demat custody, and multi-asset execution capabilities.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Vision & Mission */}
      <section className="py-12 md:py-20">
        <div className="craft-shell grid grid-cols-1 md:grid-cols-2 gap-7">
          <Reveal delayMs={40} className="relative">
            <CollageSwatch
              color="marigold"
              className="hidden sm:block absolute -inset-2 -rotate-1 opacity-75"
            />
            <div className="relative h-full rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-8 md:p-10 shadow-[var(--shadow-xl)]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-[12px] bg-[#fde99b] flex items-center justify-center text-[#030302]">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#41413f]">
                  Our Vision
                </span>
              </div>
              <h2 className="mt-5 craft-heading-sm text-[#030302]">
                A trusted multi-generational wealth partner for every investor we serve.
              </h2>
              <p className="mt-4 text-[15px] md:text-base leading-relaxed text-[#41413f]">
                To empower families and professionals to build resilient, transparent, and
                purpose-driven wealth that outlasts market volatility and supports meaningful
                life legacies.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="relative">
            <CollageSwatch
              color="mint"
              className="hidden sm:block absolute -inset-2 rotate-1 opacity-75"
            />
            <div className="relative h-full rounded-[24px] bg-[#030302] text-[#ffffff] p-8 md:p-10 shadow-[var(--shadow-xl)]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-[12px] bg-[#9bd8a9] flex items-center justify-center text-[#030302]">
                  <Target className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9bd8a9]">
                  Our Mission
                </span>
              </div>
              <h2 className="mt-5 craft-heading-sm text-[#ffffff]">
                Combine institutional infrastructure with personalised human stewardship.
              </h2>
              <p className="mt-4 text-[15px] md:text-base leading-relaxed text-[#bebbba]">
                To simplify investing across equities, mutual funds, IPOs, fixed income, PMS, and
                AIFs through honest risk disclosure, disciplined asset allocation, and responsive
                servicing.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Association with Nuvama Wealth */}
      <section className="py-16 md:py-24">
        <div className="craft-shell grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal direction="right" className="lg:col-span-5">
            <span className="inline-block rounded-full bg-[#b8caf5]/65 px-3.5 py-1 text-xs font-semibold text-[#030302]">
              02 / Partnership Structure
            </span>
            <h2 className="mt-3 craft-heading-sm text-[#030302]">
              Our Association with Nuvama Wealth
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#41413f]">
              Three Arrow Legacy is proud to operate as a{" "}
              <strong className="text-[#030302]">Nuvama Wealth – Franchise Partner</strong>. Our
              primary brand identity is Three Arrow Legacy, and this website represents our
              franchise practice—not Nuvama Wealth&apos;s corporate portal.
            </p>
          </Reveal>
          <StaggerGroup className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Regulated Principal Execution",
                desc: "Trading, Demat custody, clearing, and settlement run on Nuvama Wealth's regulated capital market infrastructure.",
                bg: "bg-[#9bd8a9]/40",
              },
              {
                title: "Research & Multi-Asset Access",
                desc: "Clients gain access to equity research, IPO/ASBA channels, mutual funds, bonds, PMS, and AIFs.",
                bg: "bg-[#fde99b]/55",
              },
              {
                title: "Local Relationship Continuity",
                desc: "Three Arrow Legacy provides accessible, personal onboarding, KYC guidance, and ongoing portfolio reviews.",
                bg: "bg-[#b8caf5]/50",
              },
              {
                title: "Strict Compliance Governance",
                desc: "All funds and securities flow strictly through regulated clearing/principal accounts with transparent disclosures.",
                bg: "bg-[#9ed4ef]/50",
              },
            ].map((card) => (
              <StaggerItem
                key={card.title}
                hoverLift
                className="rounded-[20px] border border-[#e1e1e1] p-6 bg-[#ffffff] shadow-[var(--shadow-md-2)]"
              >
                <div
                  className={`w-10 h-10 rounded-[12px] ${card.bg} flex items-center justify-center text-[#030302]`}
                >
                  <Handshake className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#030302]">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-[#41413f]">{card.desc}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Our Approach & Commitment */}
      <section className="py-12 md:py-20">
        <div className="craft-shell space-y-16">
          <div>
            <Reveal>
              <span className="inline-block rounded-full bg-[#fde99b] px-3.5 py-1 text-xs font-semibold text-[#030302]">
                03 / Our Approach
              </span>
              <h2 className="mt-3 craft-heading-sm text-[#030302]">
                Four-Stage Wealth Methodology
              </h2>
            </Reveal>
            <StaggerGroup className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-5">
              {[
                {
                  step: "01. Assess",
                  tint: "bg-[#9bd8a9]/45",
                  title: "Risk & Goal Mapping",
                  desc: "Understand cash flows, existing assets, liabilities, tax context, and time horizons.",
                },
                {
                  step: "02. Architect",
                  tint: "bg-[#fde99b]/65",
                  title: "Asset Allocation",
                  desc: "Balance core equity growth, fixed-income stability, and selective alternates.",
                },
                {
                  step: "03. Execute",
                  tint: "bg-[#b8caf5]/55",
                  title: "Disciplined Deployment",
                  desc: "Implement through verified Demat, SIP, IPO, bond, or PMS/AIF channels.",
                },
                {
                  step: "04. Steward",
                  tint: "bg-[#9ed4ef]/55",
                  title: "Periodic Rebalancing",
                  desc: "Track progress against milestones and adapt calmly as life priorities evolve.",
                },
              ].map((step) => (
                <StaggerItem
                  key={step.step}
                  hoverLift
                  className="rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-6 shadow-[var(--shadow-md-2)]"
                >
                  <span
                    className={`inline-block rounded-full ${step.tint} px-3 py-1 text-xs font-semibold text-[#030302]`}
                  >
                    {step.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#030302]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#41413f]">{step.desc}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <Reveal>
            <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-8 md:p-10 shadow-[var(--shadow-xl)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#0087ff]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#41413f]">
                  04 / Our Commitment to Clients
                </span>
              </div>
              <h2 className="mt-2 craft-heading-sm text-[#030302]">
                Honest counsel without exaggerated promises.
              </h2>
              <p className="mt-3 text-[15px] md:text-base leading-relaxed text-[#41413f]">
                We commit to explaining both upside potential and downside risks in plain
                language, disclosing applicable fees upfront, respecting your privacy, and never
                encouraging speculative churn.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <DematActionButton label="Open Demat Account" variant="pill" className="w-full" />
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-[14px] border border-[#e1e1e1] bg-[#f7f7f7] py-3.5 px-5 text-sm font-medium text-[#030302] hover:bg-[#efefef] craft-transition"
              >
                Schedule a Conversation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* Our Team (Verified Information Only) */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-block rounded-full bg-[#9bd8a9]/55 px-3.5 py-1 text-xs font-semibold text-[#030302]">
                05 / Our Team
              </span>
              <h2 className="mt-3 craft-heading-sm text-[#030302]">
                Leadership &amp; Advisory Desk
              </h2>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#41413f]">
              Verified Profiles Only
            </span>
          </div>

          {siteConfig.team.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {siteConfig.team.map((member) => (
                <div
                  key={member.name}
                  className="rounded-[20px] border border-[#e1e1e1] p-6 bg-[#ffffff] shadow-[var(--shadow-md-2)]"
                >
                  <span className="inline-block rounded-full bg-[#fde99b]/65 px-3 py-1 text-xs font-semibold text-[#030302]">
                    {member.role}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-[#030302]">{member.name}</h3>
                  <p className="mt-1 text-xs font-medium text-[#41413f]">{member.credentials}</p>
                  <p className="mt-3 text-sm leading-6 text-[#41413f]">{member.bio}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 sm:p-8 shadow-[var(--shadow-xl)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#0087ff]" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#41413f]">
                    Dedicated Relationship Team
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-[#030302]">
                  Three Arrows Legacy Advisory &amp; Dealing Desk
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#41413f]">
                  Our advisory and client servicing desk coordinates Demat onboarding, portfolio
                  reviews, mutual fund allocations, and IPO/fixed-income execution in association
                  with Nuvama Wealth.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3">
                <div className="rounded-[16px] border border-[#e1e1e1] bg-[#fff3e7] p-4 flex items-center gap-3">
                  <Award className="w-5 h-5 text-[#ff4500] shrink-0" />
                  <span className="text-xs text-[#030302]">
                    Nuvama Wealth – Franchise Partner • Client-First Wealth Stewardship
                  </span>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#030302] text-[#ffffff] py-3 px-5 text-sm font-medium hover:bg-[#41413f] craft-transition"
                >
                  Connect with Our Desk →
                </Link>
              </div>
            </div>
          )}

          {/* Governance Principles & Internal Navigation */}
          <Reveal className="mt-12">
            <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-7 md:p-10 shadow-[var(--shadow-xl)]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#efefef]">
                <div>
                  <span className="inline-block rounded-full bg-[#b8caf5]/60 px-3 py-1 text-xs font-semibold text-[#030302]">
                    06 / Investor Charter &amp; Stewardship
                  </span>
                  <h2 className="mt-2.5 craft-heading-sm text-[#030302]">
                    How we protect client trust across market cycles
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/services"
                    className="rounded-full bg-[#030302] text-[#ffffff] px-5 py-2.5 text-xs font-semibold hover:bg-[#41413f] craft-transition"
                  >
                    Explore 18 Capabilities →
                  </Link>
                  <Link
                    href="/regulatory"
                    className="rounded-full border border-[#e1e1e1] bg-[#f7f7f7] text-[#030302] px-5 py-2.5 text-xs font-semibold hover:bg-[#efefef] craft-transition"
                  >
                    View Regulatory Disclosures
                  </Link>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    title: "Suitability Before Product",
                    copy: "Recommendations are mapped to liquidity windows, tax brackets, and drawdown tolerance rather than short-term market trends.",
                  },
                  {
                    title: "Direct Regulated Custody",
                    copy: "Client funds and securities remain strictly within SEBI-regulated clearing, depository (CDSL/NSDL), and AMC/issuer rails.",
                  },
                  {
                    title: "Structured Periodic Reviews",
                    copy: "Dedicated review cadences evaluate asset drift, fixed-income maturity ladders, and evolving family milestones.",
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-[16px] border border-[#efefef] bg-[#fff3e7]/55 p-5"
                  >
                    <h3 className="text-base font-bold text-[#030302]">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#41413f]">{pillar.copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
