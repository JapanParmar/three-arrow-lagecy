import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { siteConfig } from "@/config/siteConfig";
import { BrandMark } from "./BrandMark";
import { DematActionButton } from "./DematActionButton";

export function Footer() {
  return (
    <footer className="bg-[#fff3e7] pt-10 pb-12 border-t border-[#e1e1e1]">
      <Reveal className="craft-shell space-y-8">
        {/* Ink Callout Card inside the warm Canvas */}
        <div className="rounded-[20px] sm:rounded-[24px] bg-[#030302] text-[#ffffff] p-5 sm:p-8 md:p-12 shadow-[var(--shadow-xl)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-[#ffffff]/15">
            <div className="space-y-3 max-w-xl">
              <BrandMark dark showSubtext />
              <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#bebbba]">{siteConfig.brand.summary}</p>
              <span className="inline-flex items-center rounded-full bg-[#9bd8a9]/20 border border-[#9bd8a9]/40 px-3 py-1 text-xs font-medium text-[#9bd8a9]">
                {siteConfig.brand.tagline}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
              <DematActionButton label="Open Demat Account" variant="soft" className="w-full sm:w-auto" />
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[14px] border border-[#ffffff]/25 px-6 py-3.5 text-[15px] font-medium text-[#ffffff] hover:bg-[#ffffff]/10 craft-transition w-full sm:w-auto"
              >
                Talk to an Advisor
              </Link>
            </div>
          </div>

          {/* Balanced 4-Column Directory */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-10 border-b border-[#ffffff]/15">
            {/* Column 1: Company & Hub */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#fde99b] mb-4">
                Company &amp; Investor Hub
              </h3>
              <ul className="space-y-2.5 text-sm text-[#ffffff]/85">
                {[
                  { label: "Home", href: "/" },
                  { label: "About Us", href: "/about" },
                  { label: "IPO Centre", href: "/ipo-centre" },
                  { label: "Open Account", href: "/open-account" },
                  { label: "Pricing & Brokerage", href: "/pricing", hidden: true },
                  { label: "Frequently Asked Questions", href: "/faqs" },
                  { label: "Downloads & KYC Checklist", href: "/downloads" },
                  { label: "Contact Us", href: "/contact" },
                ]
                  .filter((link) => !("hidden" in link && link.hidden))
                  .map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-[#fde99b] hover:underline underline-offset-4 craft-transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Capital Markets & Managed Funds */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9bd8a9] mb-4">
                Markets &amp; Managed Funds
              </h3>
              <ul className="space-y-2.5 text-sm text-[#ffffff]/85">
                {[
                  { label: "Equity & Stock Trading", href: "/services/equity-stock-trading" },
                  { label: "Demat Accounts", href: "/services/demat-accounts" },
                  { label: "Physical-to-Demat Shares", href: "/services/physical-to-demat" },
                  { label: "Futures & Options (F&O)", href: "/services/futures-options" },
                  { label: "Mutual Funds & SIPs", href: "/services/mutual-funds-sips" },
                  { label: "IPO Investments", href: "/services/ipo-investments" },
                  { label: "Portfolio Management (PMS)", href: "/services/pms" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-[#9bd8a9] hover:underline underline-offset-4 craft-transition"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Alternates, Fixed Income & Planning */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#b8caf5] mb-4">
                Alternates &amp; Advisory
              </h3>
              <ul className="space-y-2.5 text-sm text-[#ffffff]/85">
                {[
                  { label: "Alternative Funds (AIFs)", href: "/services/aif" },
                  { label: "Fixed Income & Bonds", href: "/services/fixed-income-bonds" },
                  { label: "Corporate Fixed Deposits", href: "/services/corporate-fixed-deposits" },
                  { label: "Life, Term & Health Insurance", href: "/services/term-life-insurance" },
                  { label: "Pension & Child Education Plans", href: "/services/pension-retirement-plans" },
                  { label: "Unlisted & Pre-IPO Shares", href: "/services/unlisted-shares-pre-ipo" },
                  { label: "Wealth Management", href: "/services/wealth-management" },
                  { label: "Financial Planning", href: "/services/financial-planning" },
                  { label: "View All 18 Services →", href: "/services" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-[#b8caf5] hover:underline underline-offset-4 craft-transition"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Desk & Compliance */}
            <div className="space-y-7">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#fde99b] mb-4">
                  Contact Desk
                </h3>
                <ul className="space-y-3 text-sm text-[#ffffff]/85">
                  <li className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#fde99b] shrink-0 mt-0.5" aria-hidden="true" />
                    {siteConfig.contact.phoneConfigured ? (
                      <a href={siteConfig.contact.phoneHref} className="hover:text-[#fde99b]">
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    ) : (
                      <span className="text-xs leading-5 text-[#bebbba]">
                        {siteConfig.contact.phoneDisplay}
                      </span>
                    )}
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-[#fde99b] shrink-0 mt-0.5" aria-hidden="true" />
                    {siteConfig.contact.emailConfigured ? (
                      <a
                        href={siteConfig.contact.emailHref}
                        className="hover:text-[#fde99b] break-all"
                      >
                        {siteConfig.contact.emailDisplay}
                      </a>
                    ) : (
                      <span className="text-xs leading-5 text-[#bebbba] break-words">
                        {siteConfig.contact.emailDisplay}
                      </span>
                    )}
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MessageSquare
                      className="w-4 h-4 text-[#fde99b] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    {siteConfig.contact.whatsappConfigured ? (
                      <a
                        href={siteConfig.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#fde99b]"
                      >
                        WhatsApp Advisory Desk
                      </a>
                    ) : (
                      <Link
                        href="/contact"
                        className="text-xs leading-5 text-[#bebbba] hover:text-[#fde99b]"
                      >
                        {siteConfig.contact.whatsappDisplay}
                      </Link>
                    )}
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#fde99b] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-xs leading-5 text-[#bebbba]">
                      {siteConfig.contact.officeAddress}
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9bd8a9] mb-3">
                  Governance &amp; Legal
                </h3>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#ffffff]/80">
                  {[
                    { label: "Regulatory Info", href: "/regulatory" },
                    { label: "Investor Charter", href: "/regulatory#investor-charter" },
                    { label: "Grievance Desk", href: "/regulatory#grievance-redressal" },
                    { label: "Risk Disclosure", href: "/regulatory#risk-disclosure" },
                    { label: "Privacy Policy", href: "/regulatory#privacy-policy" },
                    { label: "Terms & Conditions", href: "/regulatory#terms-conditions" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="hover:text-[#9bd8a9] hover:underline underline-offset-4 craft-transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Mandatory Risk Disclosure & Copyright */}
          <div className="pt-8 space-y-6">
            <div className="rounded-[16px] bg-[#41413f]/35 border border-[#ffffff]/10 p-5 md:p-6 text-xs leading-6 text-[#ffffff]/85">
              <strong className="text-[#fde99b] font-semibold">Mandatory Risk Disclosure:</strong>{" "}
              Investments in securities market are subject to market risks. Read all the related
              documents carefully before investing. Three Arrow Legacy operates as a{" "}
              <span className="text-[#ffffff] font-medium">Nuvama Wealth – Franchise Partner</span>{" "}
              and is not the official corporate website of Nuvama Wealth. Authorised Person / AMFI /
              entity registration codes:{" "}
              <span className="text-[#ffffff]">{siteConfig.regulatoryIds.authorisedPersonCode}</span>.
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#bebbba]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>© {new Date().getFullYear()} Three Arrow Legacy. All Rights Reserved.</span>
                <span className="text-[#9bd8a9] font-medium">
                  {siteConfig.brand.partnerAssociation}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {[
                  { label: "LinkedIn", href: siteConfig.socials.linkedin },
                  { label: "X (Twitter)", href: siteConfig.socials.x },
                  { label: "Instagram", href: siteConfig.socials.instagram },
                  { label: "YouTube", href: siteConfig.socials.youtube },
                ].map((network) =>
                  network.href ? (
                    <Magnetic key={network.label} strength={0.2}>
                      <a
                        href={network.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-[#ffffff]/20 px-3.5 py-1 text-xs font-medium text-[#ffffff]/85 hover:border-[#fde99b] hover:bg-[#fde99b]/10 hover:text-[#fde99b] craft-transition"
                      >
                        {network.label}
                      </a>
                    </Magnetic>
                  ) : (
                    <Magnetic key={network.label} strength={0.2}>
                      <Link
                        href="/contact"
                        className="rounded-full border border-[#ffffff]/20 px-3.5 py-1 text-xs font-medium text-[#ffffff]/85 hover:border-[#fde99b] hover:bg-[#fde99b]/10 hover:text-[#fde99b] craft-transition"
                      >
                        {network.label}
                      </Link>
                    </Magnetic>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
