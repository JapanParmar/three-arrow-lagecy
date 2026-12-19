"use client";

import { MessageSquare } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import Navbar2, { type MegaMenu, type NavbarItem } from "@/components/ui/navbar2";
import { AdvisorDrawer } from "./AdvisorDrawer";
import { BrandMark } from "./BrandMark";
import { DematActionButton } from "./DematActionButton";

const SHOW_PRICING = false;

const allNavItems: readonly NavbarItem[] = [
  { label: "Services", hasMenu: true },
  { label: "IPO Centre", hasMenu: false, href: "/ipo-centre" },
  { label: "Pricing", hasMenu: true },
  { label: "Resources", hasMenu: true },
  { label: "Contact", hasMenu: false, href: "/contact" },
];

const navItems: readonly NavbarItem[] = allNavItems.filter(
  (item) => SHOW_PRICING || item.label !== "Pricing"
);

const megaMenus: Record<string, MegaMenu> = {
  Services: {
    columns: [
      {
        eyebrow: "Capital Markets & SIPs",
        links: [
          {
            label: "Equity & Stock Trading",
            href: "/services/equity-stock-trading",
            active: true,
          },
          { label: "Demat Accounts", href: "/services/demat-accounts" },
          { label: "Physical-to-Demat Shares", href: "/services/physical-to-demat" },
          { label: "Futures & Options", href: "/services/futures-options" },
          { label: "Mutual Funds & SIPs", href: "/services/mutual-funds-sips" },
          {
            label: "IPO Investments",
            href: "/services/ipo-investments",
            badge: "Primary",
          },
        ],
      },
      {
        eyebrow: "FDs, Insurance & Wealth",
        links: [
          { label: "Corporate Fixed Deposits (FDs)", href: "/services/corporate-fixed-deposits" },
          { label: "Life, Health & Pension Insurance", href: "/services/term-life-insurance" },
          { label: "Portfolio Management (PMS)", href: "/services/pms" },
          { label: "Alternative Funds (AIFs)", href: "/services/aif" },
          { label: "Fixed Income & Bonds", href: "/services/fixed-income-bonds" },
          { label: "Wealth Management", href: "/services/wealth-management" },
          { label: "Explore all 18 services", href: "/services" },
        ],
      },
    ],
    footerLinks: [
      { label: "Regulatory Information", href: "/regulatory" },
      { label: "Privacy Policy", href: "/regulatory#privacy-policy" },
      { label: "Terms & Conditions", href: "/regulatory#terms-conditions" },
    ],
    showSocials: true,
    image: {
      src: "/images/nav-services.jpg",
      alt: "Three Arrow Legacy financial journal and wealth workspace",
    },
    imageCaption: "Explore Three Arrow Legacy capabilities",
  },
  Pricing: {
    columns: [
      {
        eyebrow: "Brokerage Tiers",
        links: [
          { label: "Investor Essential", href: "/pricing" },
          {
            label: "Advisory & Active",
            href: "/pricing",
            active: true,
            badge: "Recommended",
          },
          { label: "HNI & Family Office", href: "/pricing" },
        ],
      },
      {
        eyebrow: "Account & Tariff Details",
        links: [
          { label: "Open Demat Account", href: "/open-account" },
          { label: "Compare Brokerage Table", href: "/pricing" },
          { label: "Request Tariff Schedule", href: "/contact?service=Wealth+Management" },
        ],
      },
    ],
    footerLinks: [
      { label: "Statutory levies & tariff verification notice", href: "/pricing" },
    ],
    image: {
      src: "/images/nav-pricing.svg",
      alt: "Stationery cards and tariff schedule desk",
    },
    imageCaption: "Transparent tariffs aligned with your cadence",
  },
  Resources: {
    columns: [
      {
        eyebrow: "Investor Knowledge Hub",
        links: [
          { label: "Downloads & KYC Checklist", href: "/downloads" },
          { label: "Frequently Asked Questions", href: "/faqs", badge: "Guide" },
          { label: "About Three Arrow Legacy", href: "/about" },
        ],
      },
      {
        eyebrow: "Compliance & Support",
        links: [
          { label: "Regulatory Information", href: "/regulatory" },
          { label: "SEBI Investor Charter", href: "/regulatory#investor-charter" },
          { label: "Grievance Redressal", href: "/regulatory#grievance-redressal" },
        ],
      },
    ],
    footerLinks: [
      { label: "Risk Disclosure & Investor Caution", href: "/regulatory#risk-disclosure" },
    ],
    image: {
      src: "/images/nav-resources.svg",
      alt: "Calm reading corner with investor books and notebook",
    },
    imageCaption: "Clear governance & investor guidance",
  },
};

export function Header() {
  const pathname = usePathname();
  const [advisorOpen, setAdvisorOpen] = useState(false);

  return (
    <>
      <Navbar2
        brandSlot={<BrandMark showSubtext compactSubtextOnTablet />}
        navItems={navItems}
        megaMenus={megaMenus}
        activePath={pathname}
        showLanguageSwitcher={false}
        secondaryActionSlot={
          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={() => setAdvisorOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#e1e1e1] bg-[#f7f7f7] px-3.5 py-2 text-[13px] font-semibold text-[#030302] craft-transition hover:bg-[#fde99b]/55 cursor-pointer whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#0087ff]" aria-hidden="true" />
              <span>Advisor Desk</span>
            </button>
          </Magnetic>
        }
        mobileExtraActionSlot={
          <button
            type="button"
            onClick={() => setAdvisorOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-[#e1e1e1] bg-[#f7f7f7] px-5 py-3 text-sm font-semibold text-[#030302] hover:bg-[#efefef] cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-[#0087ff]" aria-hidden="true" />
            <span>Open Advisor Quick Desk</span>
          </button>
        }
        primaryActionSlot={<DematActionButton label="Open Demat" variant="header" />}
      />

      <AdvisorDrawer open={advisorOpen} onClose={() => setAdvisorOpen(false)} />
    </>
  );
}
