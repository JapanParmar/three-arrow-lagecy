import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, FileText, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { DematActionButton } from "@/components/DematActionButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Open Account",
  description:
    "Open a Demat & Trading account with Three Arrow Legacy (Nuvama Wealth – Franchise Partner). View account types, KYC document checklist, and onboarding steps.",
};

export default function OpenAccountPage() {
  const accountFaqs = faqs.filter((f) => f.category === "Account Opening & KYC");

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="border-b border-[#D6DCE5] bg-[#0B1F3A] text-white py-16 md:py-22 bg-dot-grid-dark">
        <div className="tal-shell grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <span className="font-mono-micro text-[#C9A34A]">
              NUVAMA WEALTH – FRANCHISE PARTNER ONBOARDING
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.06]">
              Open Your Demat &amp; Trading Account
            </h1>
            <p className="mt-5 text-lg leading-7 text-white/80 max-w-2xl">
              Unlock unified access to Equity Trading, IPOs, Mutual Funds, Bonds, and Wealth
              Management with dedicated Three Arrow Legacy servicing.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <DematActionButton
                label="Open Demat Account"
                variant="gold"
                redirectOnlyIfConfigured
              />
              <Link
                href="/contact?service=Demat+Accounts"
                className="inline-flex items-center gap-2 border border-white px-6 py-4 text-[15px] font-medium text-white hover:bg-white hover:text-[#0B1F3A] tal-transition-micro"
              >
                <span>Request Assisted KYC</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 border border-[#213757] bg-[#071528] p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#C9A34A]">
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono-micro">OFFICIAL KYC SECURITY</span>
            </div>
            <p className="text-sm leading-6 text-white/80">
              Three Arrow Legacy never collects PAN, Aadhaar, or banking passwords on unverified
              website forms. All KYC happens strictly via the official Nuvama Wealth franchise
              onboarding workflow.
            </p>
            <div className="border-t border-[#213757] pt-3 font-mono-micro text-white/60">
              CDSL / NSDL DEPOSITORY ALIGNED
            </div>
          </div>
        </div>
      </section>

      {/* Account Opening Benefits */}
      <section className="py-16 border-b border-[#D6DCE5]">
        <div className="tal-shell">
          <span className="font-mono-micro text-[#174EA6]">ACCOUNT OPENING BENEFITS</span>
          <h2 className="mt-2 text-3xl font-semibold text-[#0B1F3A]">
            One relationship. Multi-asset readiness.
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#D6DCE5] divide-y md:divide-y-0 md:divide-x divide-[#D6DCE5]">
            {[
              {
                title: "Unified 2-in-1 Access",
                desc: "Hold equities, ETFs, sovereign bonds, and mutual funds inside one consolidated Demat account.",
              },
              {
                title: "IPO & ASBA/UPI Ready",
                desc: "Apply smoothly to Mainboard and SME public issues with direct Demat allotment credit.",
              },
              {
                title: "Dedicated Servicing Desk",
                desc: "Human support from Three Arrow Legacy for KYC updates, nominations, and portfolio reviews.",
              },
              {
                title: "Research & Reporting",
                desc: "Access equity research, consolidated holding statements, and annual capital gains summaries.",
              },
            ].map((b) => (
              <div key={b.title} className="p-6">
                <CheckCircle2 className="w-5 h-5 text-[#174EA6]" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold text-[#0B1F3A]">{b.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#525B6C]">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Account Types */}
      <section className="py-16 bg-[#F5F7FA] border-b border-[#D6DCE5]">
        <div className="tal-shell">
          <span className="font-mono-micro text-[#174EA6]">ACCOUNT CATEGORIES</span>
          <h2 className="mt-2 text-3xl font-semibold text-[#0B1F3A]">
            Account Types Supported
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                type: "INDIVIDUAL",
                title: "Resident Individual Account",
                desc: "Paperless digital e-KYC onboarding for resident Indian citizens investing in equities, MFs, IPOs, and bonds.",
              },
              {
                type: "JOINT / FAMILY",
                title: "Joint Demat Account",
                desc: "Up to three holders with clear survivorship and nomination continuity for family holdings.",
              },
              {
                type: "HUF & CORPORATE",
                title: "HUF / Partnership / Corporate",
                desc: "Assisted documentation for Hindu Undivided Families, LLPs, and private/public company treasuries.",
              },
              {
                type: "NRI (PIS / NON-PIS)",
                title: "Non-Resident Indian Accounts",
                desc: "Compliant NRE/NRO Demat & Trading workflows for NRIs participating in Indian capital markets.",
              },
            ].map((acc) => (
              <div key={acc.type} className="border border-[#D6DCE5] bg-white p-6 flex flex-col justify-between">
                <div>
                  <span className="font-mono-micro text-[#C9A34A]">{acc.type}</span>
                  <h3 className="mt-2 text-lg font-semibold text-[#0B1F3A]">{acc.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#525B6C]">{acc.desc}</p>
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent(`Account Opening (${acc.type})`)}`}
                  className="mt-5 font-mono-micro text-[#174EA6] hover:text-[#0B1F3A]"
                >
                  Request Checklist →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-step Process & Required Documents */}
      <section className="py-16 border-b border-[#D6DCE5]">
        <div className="tal-shell grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Steps */}
          <div className="lg:col-span-7">
            <span className="font-mono-micro text-[#174EA6]">STEP-BY-STEP PROCESS</span>
            <h2 className="mt-2 text-3xl font-semibold text-[#0B1F3A]">
              How Account Opening Works
            </h2>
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
                <div key={s.step} className="border border-[#D6DCE5] p-5 flex gap-4 bg-white">
                  <span className="font-mono text-sm font-semibold text-[#174EA6] shrink-0 pt-0.5">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0B1F3A]">{s.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#525B6C]">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Required Documents */}
          <div className="lg:col-span-5">
            <div className="border border-[#0B1F3A] bg-[#F5F7FA] p-7">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#174EA6]" aria-hidden="true" />
                <span className="font-mono-micro text-[#174EA6]">REQUIRED DOCUMENTS</span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold text-[#0B1F3A]">
                Individual KYC Checklist
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-[#252B36]">
                {[
                  "PAN Card (mandatory for all capital market accounts)",
                  "Aadhaar Card (linked to mobile number for Aadhaar e-Sign)",
                  "Bank Proof (Cancelled personalised cheque or latest bank statement)",
                  "Passport-size Photograph & Scanned Signature on white paper",
                  "Income Proof (ITR / Form 16 / 6-month bank statement — required only for F&O / Derivatives activation)",
                  "Nominee Details (recommended under SEBI nomination norms)",
                ].map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#174EA6] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-[#D6DCE5] space-y-3">
                <DematActionButton
                  label="Proceed to Open Account"
                  variant="navy"
                  className="w-full"
                  redirectOnlyIfConfigured
                />
                <Link
                  href="/downloads"
                  className="block text-center font-mono-micro text-[#174EA6] hover:text-[#0B1F3A]"
                >
                  Download Offline KYC &amp; Account Forms →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Account Opening FAQs */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="tal-shell max-w-4xl">
          <span className="font-mono-micro text-[#174EA6]">ACCOUNT OPENING FAQS</span>
          <h2 className="mt-2 text-3xl font-semibold text-[#0B1F3A] mb-6">
            Common Onboarding Questions
          </h2>
          <div className="bg-white border border-[#D6DCE5] p-6 md:p-8">
            <FaqAccordion items={accountFaqs} defaultOpenFirst />
          </div>
        </div>
      </section>
    </div>
  );
}
