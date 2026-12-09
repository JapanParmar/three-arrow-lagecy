import type { Metadata } from "next";
import { ArrowRight, Award, Compass, Handshake, ShieldCheck, Target, Users } from "lucide-react";
import Link from "next/link";
import { DematActionButton } from "@/components/DematActionButton";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Three Arrow Legacy — our story, vision, mission, approach, commitment to clients, and franchise association with Nuvama Wealth.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="border-b border-[#D6DCE5] bg-[#F5F7FA] py-14 md:py-20 bg-hairline-grid">
        <div className="tal-shell">
          <div className="max-w-4xl">
            <span className="font-mono-micro text-[#174EA6]">ABOUT THREE ARROW LEGACY</span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#0B1F3A] leading-[1.06]">
              Trusted guidance for building wealth and securing lasting legacies.
            </h1>
            <p className="mt-5 text-lg leading-7 text-[#525B6C] max-w-2xl">
              Three Arrow Legacy is a dedicated financial services partner offering structured
              investment solutions, wealth management, and long-term financial planning in
              association with Nuvama Wealth.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-20 border-b border-[#D6DCE5]">
        <div className="tal-shell grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <span className="font-mono-micro text-[#174EA6]">01 / OUR STORY</span>
            <h2 className="mt-2 text-3xl font-semibold text-[#0B1F3A]">
              Why Three Arrow Legacy Exists
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-base leading-7 text-[#525B6C]">
            <p>
              Investors today face no shortage of apps, tips, and fragmented financial products—yet
              many families still lack a coherent, long-term plan that ties their daily savings,
              market participation, tax efficiency, and family protection together.
            </p>
            <p>
              Three Arrow Legacy was founded around three enduring pillars represented by our
              name: <strong className="text-[#0B1F3A]">Clarity of Direction</strong>,{" "}
              <strong className="text-[#0B1F3A]">Disciplined Execution</strong>, and{" "}
              <strong className="text-[#0B1F3A]">Intergenerational Continuity</strong>. Rather than
              chasing short-term market noise, we walk beside individuals, professionals, and
              business families across market cycles.
            </p>
            <p>
              By associating with <strong className="text-[#0B1F3A]">Nuvama Wealth</strong> as a
              Franchise Partner, we pair local relationship accountability with institutional-grade
              research, Demat custody, and multi-asset execution capabilities.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 md:py-20 bg-[#F5F7FA] border-b border-[#D6DCE5]">
        <div className="tal-shell">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-[#D6DCE5] bg-white p-8 md:p-10">
              <div className="flex items-center gap-3">
                <Compass className="w-5 h-5 text-[#174EA6]" aria-hidden="true" />
                <span className="font-mono-micro text-[#174EA6]">OUR VISION</span>
              </div>
              <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-[#0B1F3A]">
                A trusted multi-generational wealth partner for every investor we serve.
              </h2>
              <p className="mt-3 text-sm md:text-base leading-7 text-[#525B6C]">
                To empower families and professionals to build resilient, transparent, and
                purpose-driven wealth that outlasts market volatility and supports meaningful
                life legacies.
              </p>
            </div>

            <div className="border border-[#0B1F3A] bg-[#0B1F3A] text-white p-8 md:p-10 bg-dot-grid-dark">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-[#C9A34A]" aria-hidden="true" />
                <span className="font-mono-micro text-[#C9A34A]">OUR MISSION</span>
              </div>
              <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-white">
                Combine institutional infrastructure with personalised human stewardship.
              </h2>
              <p className="mt-3 text-sm md:text-base leading-7 text-white/80">
                To simplify investing across equities, mutual funds, IPOs, fixed income, PMS, and
                AIFs through honest risk disclosure, disciplined asset allocation, and responsive
                servicing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Association with Nuvama Wealth */}
      <section className="py-16 md:py-20 border-b border-[#D6DCE5]">
        <div className="tal-shell grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <span className="font-mono-micro text-[#174EA6]">02 / PARTNERSHIP STRUCTURE</span>
            <h2 className="mt-2 text-3xl font-semibold text-[#0B1F3A]">
              Our Association with Nuvama Wealth
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#525B6C]">
              Three Arrow Legacy is proud to operate as a{" "}
              <strong className="text-[#0B1F3A]">Nuvama Wealth – Franchise Partner</strong>. Our
              primary brand identity is Three Arrow Legacy, and this website represents our
              franchise practice—not Nuvama Wealth&apos;s corporate portal.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Regulated Principal Execution",
                desc: "Trading, Demat custody, clearing, and settlement run on Nuvama Wealth's regulated capital market infrastructure.",
              },
              {
                title: "Research & Multi-Asset Access",
                desc: "Clients gain access to equity research, IPO/ASBA channels, mutual funds, bonds, PMS, and AIFs.",
              },
              {
                title: "Local Relationship Continuity",
                desc: "Three Arrow Legacy provides accessible, personal onboarding, KYC guidance, and ongoing portfolio reviews.",
              },
              {
                title: "Strict Compliance Governance",
                desc: "All funds and securities flow strictly through regulated clearing/principal accounts with transparent disclosures.",
              },
            ].map((card) => (
              <div key={card.title} className="border border-[#D6DCE5] p-6 bg-white">
                <Handshake className="w-5 h-5 text-[#174EA6]" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold text-[#0B1F3A]">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-[#525B6C]">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach & Commitment */}
      <section className="py-16 md:py-20 bg-[#F5F7FA] border-b border-[#D6DCE5]">
        <div className="tal-shell space-y-16">
          <div>
            <span className="font-mono-micro text-[#174EA6]">03 / OUR APPROACH</span>
            <h2 className="mt-2 text-3xl font-semibold text-[#0B1F3A]">
              Four-Stage Wealth Methodology
            </h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-4 border border-[#D6DCE5] bg-white divide-y md:divide-y-0 md:divide-x divide-[#D6DCE5]">
              {[
                {
                  step: "01. ASSESS",
                  title: "Risk & Goal Mapping",
                  desc: "Understand cash flows, existing assets, liabilities, tax context, and time horizons.",
                },
                {
                  step: "02. ARCHITECT",
                  title: "Asset Allocation",
                  desc: "Balance core equity growth, fixed-income stability, and selective alternates.",
                },
                {
                  step: "03. EXECUTE",
                  title: "Disciplined Deployment",
                  desc: "Implement through verified Demat, SIP, IPO, bond, or PMS/AIF channels.",
                },
                {
                  step: "04. STEWARD",
                  title: "Periodic Rebalancing",
                  desc: "Track progress against milestones and adapt calmly as life priorities evolve.",
                },
              ].map((step) => (
                <div key={step.step} className="p-6">
                  <span className="font-mono-micro text-[#C9A34A]">{step.step}</span>
                  <h3 className="mt-3 text-lg font-semibold text-[#0B1F3A]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#525B6C]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#D6DCE5] bg-white p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#174EA6]" aria-hidden="true" />
                <span className="font-mono-micro text-[#174EA6]">04 / OUR COMMITMENT TO CLIENTS</span>
              </div>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-[#0B1F3A]">
                Honest counsel without exaggerated promises.
              </h2>
              <p className="mt-3 text-sm md:text-base leading-7 text-[#525B6C]">
                We commit to explaining both upside potential and downside risks in plain
                language, disclosing applicable fees upfront, respecting your privacy, and never
                encouraging speculative churn.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <DematActionButton label="Open Demat Account" variant="gold" />
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-[#0B1F3A] py-3.5 px-5 text-sm font-medium text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white tal-transition-micro"
              >
                Schedule a Conversation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team (Verified Information Only) */}
      <section className="py-16 md:py-20">
        <div className="tal-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono-micro text-[#174EA6]">05 / OUR TEAM</span>
              <h2 className="mt-2 text-3xl font-semibold text-[#0B1F3A]">
                Leadership &amp; Advisory Desk
              </h2>
            </div>
            <span className="font-mono-micro text-[#525B6C]">VERIFIED PROFILES ONLY</span>
          </div>

          {siteConfig.team.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {siteConfig.team.map((member) => (
                <div key={member.name} className="border border-[#D6DCE5] p-6 bg-white">
                  <span className="font-mono-micro text-[#174EA6]">{member.role}</span>
                  <h3 className="mt-2 text-xl font-semibold text-[#0B1F3A]">{member.name}</h3>
                  <p className="mt-1 text-xs font-mono text-[#525B6C]">{member.credentials}</p>
                  <p className="mt-3 text-sm leading-6 text-[#525B6C]">{member.bio}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="border border-[#D6DCE5] bg-[#F5F7FA] p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#174EA6]" aria-hidden="true" />
                  <span className="font-mono-micro text-[#174EA6]">
                    TEAM PROFILES PENDING VERIFICATION
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-semibold text-[#0B1F3A]">
                  Verified Principal &amp; Advisor Bios Configure Here
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#525B6C]">
                  To maintain strict factual integrity, Three Arrow Legacy does not publish
                  placeholder names, fabricated biographies, or unverified certifications. Add
                  verified leadership and NISM/AMFI-certified advisor profiles in{" "}
                  <code className="bg-white border border-[#D6DCE5] px-1.5 py-0.5 text-xs">
                    src/config/siteConfig.ts
                  </code>{" "}
                  under <code className="bg-white border border-[#D6DCE5] px-1.5 py-0.5 text-xs">team</code>.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3">
                <div className="border border-[#D6DCE5] bg-white p-4 flex items-center gap-3">
                  <Award className="w-5 h-5 text-[#C9A34A] shrink-0" />
                  <span className="text-xs text-[#252B36]">
                    Verified designations &amp; NISM/EUIN credentials display automatically once
                    configured.
                  </span>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-[#0B1F3A] text-white py-3 px-4 text-sm font-medium hover:bg-[#174EA6] tal-transition-micro"
                >
                  Connect with Our Desk →
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
