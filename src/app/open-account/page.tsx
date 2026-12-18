import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, FileText, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { DematActionButton } from "@/components/DematActionButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroEntrance, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import { TornPaperEdge } from "@/components/ScrapbookElements";
import { listPublishedFaqs } from "@/db/repositories/faqs";
import { buildBreadcrumbJsonLd, buildFaqPageJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Open Demat & Trading Account",
  description:
    "Open a 2-in-1 Demat & Trading account with Three Arrows Legacy (Nuvama Wealth – Franchise Partner). View account types, KYC document checklist, and onboarding steps.",
  path: "/open-account",
  keywords: ["Open Demat Account", "Trading Account KYC", "HUF Demat Account", "NRI Demat Account"],
});

export default async function OpenAccountPage() {
  const allFaqs = await listPublishedFaqs();
  const accountFaqs = allFaqs.filter((f) => f.category === "Account Opening & KYC");
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Open Account", path: "/open-account" },
  ]);
  const faqJsonLd = buildFaqPageJsonLd(accountFaqs);

  return (
    <div className="bg-[#fff3e7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Hero */}
      <section className="bg-craft-hero pt-28 md:pt-32 overflow-hidden">
        <div className="craft-shell pb-16 md:pb-22 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <HeroEntrance delay={0}>
              <span className="inline-block rounded-full bg-[#ffffff]/85 border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
                Nuvama Wealth – Franchise Partner Onboarding
              </span>
            </HeroEntrance>
            <HeroEntrance delay={0.08}>
              <h1 className="mt-4 craft-heading-lg text-[#030302]">
                Open Your Demat &amp; Trading Account
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.16}>
              <p className="mt-5 text-[18px] leading-relaxed text-[#41413f] max-w-2xl">
                Unlock unified access to Equity Trading, IPOs, Mutual Funds, Bonds, and Wealth
                Management with dedicated Three Arrows Legacy servicing.
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.24} className="mt-8 flex flex-wrap gap-4">
              <DematActionButton
                label="Open Demat Account"
                variant="pill"
                redirectOnlyIfConfigured
              />
              <Link
                href="/contact?service=Demat+Accounts"
                className="inline-flex items-center gap-2 rounded-[14px] border border-[#e1e1e1] bg-[#ffffff]/80 px-6 py-3.5 text-[15px] font-medium text-[#030302] hover:bg-[#ffffff] hover:shadow-[var(--shadow-sm)] craft-transition"
              >
                <span>Request Assisted KYC</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </HeroEntrance>
          </div>

          <HeroEntrance delay={0.28} className="lg:col-span-4 rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-7 shadow-[var(--shadow-xl)] space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-[12px] bg-[#9bd8a9]/50 flex items-center justify-center text-[#030302]">
                <Lock className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#030302]">
                Official KYC Security
              </span>
            </div>
            <p className="text-sm leading-6 text-[#41413f]">
              Three Arrow Legacy never collects PAN, Aadhaar, or banking passwords on unverified
              website forms. All KYC happens strictly via the official Nuvama Wealth franchise
              onboarding workflow.
            </p>
            <div className="border-t border-[#efefef] pt-3 text-xs font-semibold text-[#030302]">
              CDSL / NSDL Depository Aligned
            </div>
          </HeroEntrance>
        </div>
        <TornPaperEdge fill="#fff3e7" />
      </section>

      {/* Account Opening Benefits */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          <Reveal>
            <span className="inline-block rounded-full bg-[#9bd8a9]/55 px-3.5 py-1 text-xs font-semibold text-[#030302]">
              Account Opening Benefits
            </span>
            <h2 className="mt-3 craft-heading-sm text-[#030302]">
              One relationship. Multi-asset readiness.
            </h2>
          </Reveal>
          <StaggerGroup className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "Unified 2-in-1 Access",
                desc: "Hold equities, ETFs, sovereign bonds, and mutual funds inside one consolidated Demat account.",
                bg: "bg-[#9bd8a9]/40",
              },
              {
                title: "IPO & ASBA/UPI Ready",
                desc: "Apply smoothly to Mainboard and SME public issues with direct Demat allotment credit.",
                bg: "bg-[#fde99b]/60",
              },
              {
                title: "Dedicated Servicing Desk",
                desc: "Human support from Three Arrow Legacy for KYC updates, nominations, and portfolio reviews.",
                bg: "bg-[#b8caf5]/50",
              },
              {
                title: "Research & Reporting",
                desc: "Access equity research, consolidated holding statements, and annual capital gains summaries.",
                bg: "bg-[#9ed4ef]/50",
              },
            ].map((b) => (
              <StaggerItem
                key={b.title}
                hoverLift
                className="rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-6 shadow-[var(--shadow-md-2)]"
              >
                <div
                  className={`w-10 h-10 rounded-[12px] ${b.bg} flex items-center justify-center text-[#030302]`}
                >
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#030302]">{b.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#41413f]">{b.desc}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Account Types */}
      <section className="py-12 md:py-20">
        <div className="craft-shell">
          <Reveal>
            <span className="inline-block rounded-full bg-[#fde99b] px-3.5 py-1 text-xs font-semibold text-[#030302]">
              Account Categories
            </span>
            <h2 className="mt-3 craft-heading-sm text-[#030302]">Account Types Supported</h2>
          </Reveal>
          <StaggerGroup className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                type: "INDIVIDUAL",
                tint: "bg-[#9bd8a9]/45",
                title: "Resident Individual Account",
                desc: "Paperless digital e-KYC onboarding for resident Indian citizens investing in equities, MFs, IPOs, and bonds.",
              },
              {
                type: "JOINT / FAMILY",
                tint: "bg-[#fde99b]/65",
                title: "Joint Demat Account",
                desc: "Up to three holders with clear survivorship and nomination continuity for family holdings.",
              },
              {
                type: "HUF & CORPORATE",
                tint: "bg-[#b8caf5]/55",
                title: "HUF / Partnership / Corporate",
                desc: "Assisted documentation for Hindu Undivided Families, LLPs, and private/public company treasuries.",
              },
              {
                type: "NRI (PIS / NON-PIS)",
                tint: "bg-[#9ed4ef]/55",
                title: "Non-Resident Indian Accounts",
                desc: "Compliant NRE/NRO Demat & Trading workflows for NRIs participating in Indian capital markets.",
              },
            ].map((acc) => (
              <StaggerItem
                key={acc.type}
                hoverLift
                className="rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-6 shadow-[var(--shadow-md-2)] flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`inline-block rounded-full ${acc.tint} px-3 py-1 text-[11px] font-semibold text-[#030302]`}
                  >
                    {acc.type}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#030302]">{acc.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#41413f]">{acc.desc}</p>
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent(`Account Opening (${acc.type})`)}`}
                  className="mt-5 text-sm font-semibold text-[#0087ff] hover:underline"
                >
                  Request Checklist →
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Step-by-step Process & Required Documents */}
      <section className="py-12 md:py-20">
        <div className="craft-shell grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Steps */}
          <Reveal className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[#b8caf5]/65 px-3.5 py-1 text-xs font-semibold text-[#030302]">
              Step-by-Step Process
            </span>
            <h2 className="mt-3 craft-heading-sm text-[#030302]">How Account Opening Works</h2>
            <div className="mt-6 space-y-4">
              {[
                {
                  step: "01",
                  title: "Initiate Official Onboarding",
                  desc: "Click Open Demat Account to launch the verified franchise onboarding portal—or request a callback from our onboarding desk.",
                },
                {
                  step: "02",
                  title: "PAN, Mobile & Email Verification",
                  desc: "Verify contact credentials via OTP and pull existing CKYC/DigiLocker records securely.",
                },
                {
                  step: "03",
                  title: "Bank Linkage & Segment Selection",
                  desc: "Link your primary savings/current bank account and select Cash, Mutual Funds, IPO, or F&O segments.",
                },
                {
                  step: "04",
                  title: "e-Sign & In-Person Verification (IPV)",
                  desc: "Complete Aadhaar e-Sign and quick video IPV. Account credentials are issued upon exchange/depository activation.",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-[20px] border border-[#e1e1e1] p-5 flex gap-4 bg-[#ffffff] shadow-[var(--shadow-md-2)]"
                >
                  <span className="w-9 h-9 rounded-full bg-[#fde99b] text-[#030302] text-xs font-bold flex items-center justify-center shrink-0">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#030302]">{s.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#41413f]">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Required Documents */}
          <Reveal delayMs={100} className="lg:col-span-5">
            <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-7 md:p-8 shadow-[var(--shadow-xl)]">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#0087ff]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#41413f]">
                  Required Documents
                </span>
              </div>
              <h2 className="mt-2 craft-heading-sm text-[#030302]">Individual KYC Checklist</h2>
              <ul className="mt-5 space-y-3 text-sm text-[#41413f]">
                {[
                  "PAN Card (mandatory for all capital market accounts)",
                  "Aadhaar Card (linked to mobile number for Aadhaar e-Sign)",
                  "Bank Proof (Cancelled personalised cheque or latest bank statement)",
                  "Passport-size Photograph & Scanned Signature on white paper",
                  "Income Proof (ITR / Form 16 / 6-month bank statement — required only for F&O / Derivatives activation)",
                  "Nominee Details (recommended under SEBI nomination norms)",
                ].map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#030302] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-[#efefef] space-y-3">
                <DematActionButton
                  label="Proceed to Open Account"
                  variant="pill"
                  className="w-full"
                  redirectOnlyIfConfigured
                />
                <Link
                  href="/downloads"
                  className="block text-center text-xs font-semibold text-[#0087ff] hover:underline"
                >
                  Download Offline KYC &amp; Account Forms →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Account Opening FAQs */}
      <section className="py-12 md:py-20">
        <Reveal className="craft-shell max-w-4xl">
          <span className="inline-block rounded-full bg-[#9bd8a9]/55 px-3.5 py-1 text-xs font-semibold text-[#030302]">
            Account Opening FAQs
          </span>
          <h2 className="mt-3 craft-heading-sm text-[#030302] mb-6">
            Common Onboarding Questions
          </h2>
          <div className="rounded-[24px] bg-[#ffffff] border border-[#e1e1e1] p-6 md:p-8 shadow-[var(--shadow-xl)]">
            <FaqAccordion items={accountFaqs} defaultOpenFirst />
          </div>

          <div className="mt-8 rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-8 shadow-[var(--shadow-xl)] grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <span className="inline-block rounded-full bg-[#fde99b] px-3 py-1 text-xs font-semibold text-[#030302]">
                Onboarding Tips
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#030302]">Aadhaar &amp; e-Sign Readiness</h3>
              <p className="mt-2 text-sm leading-6 text-[#41413f]">
                Keep your Aadhaar-linked mobile number active for instant DigiLocker retrieval and NSDL/CDSL e-Sign completion.
              </p>
            </div>
            <div>
              <span className="inline-block rounded-full bg-[#9bd8a9]/55 px-3 py-1 text-xs font-semibold text-[#030302]">
                Security Standard
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#030302]">DDPI vs e-DIS Choice</h3>
              <p className="mt-2 text-sm leading-6 text-[#41413f]">
                Execution of DDPI is completely optional—investors may authorise every sell instruction individually via TPIN + OTP e-DIS.
              </p>
            </div>
            <div>
              <span className="inline-block rounded-full bg-[#b8caf5]/60 px-3 py-1 text-xs font-semibold text-[#030302]">
                Explore Next
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#030302]">Related Investor Resources</h3>
              <div className="mt-2 flex flex-col gap-2 text-sm font-semibold text-[#0087ff]">
                <Link href="/ipo-centre" className="hover:underline">
                  Explore Live &amp; Upcoming IPOs →
                </Link>
                <Link href="/regulatory" className="hover:underline">
                  Review Investor Charter &amp; Rights →
                </Link>
                <Link href="/faqs" className="hover:underline">
                  Browse All Investor FAQs →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
