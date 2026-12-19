"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ArrowRight, Check, ChevronDown, Languages, Menu, X } from "lucide-react";
import {
  FaXTwitter,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaThreads,
  FaWhatsapp,
} from "react-icons/fa6";

export type MegaColumn = {
  eyebrow: string;
  links: { label: string; href: string; active?: boolean; badge?: string }[];
};

export type MegaMenu = {
  columns: MegaColumn[];
  footerLinks?: { label: string; href: string }[];
  showSocials?: boolean;
  image: { src: string; alt: string };
  imageCaption?: string;
};

export type NavbarItem =
  | { label: string; hasMenu: true }
  | { label: string; hasMenu: false; href: string };

export interface Navbar2Props {
  brandSlot?: ReactNode;
  navItems?: readonly NavbarItem[];
  megaMenus?: Record<string, MegaMenu>;
  secondaryActionSlot?: ReactNode;
  primaryActionSlot?: ReactNode;
  mobileExtraActionSlot?: ReactNode;
  showLanguageSwitcher?: boolean;
  socials?: { href: string; label: string; icon: React.ComponentType<{ className?: string }> }[];
  sticky?: boolean;
  activePath?: string;
}

const DEFAULT_MEGA_MENUS: Record<string, MegaMenu> = {
  Services: {
    columns: [
      {
        eyebrow: "Capital Markets & SIPs",
        links: [
          { label: "Equity & Stock Trading", href: "/services/equity-stock-trading", active: true },
          { label: "Demat Accounts", href: "/services/demat-accounts" },
          { label: "Futures & Options", href: "/services/futures-options" },
          { label: "Mutual Funds & SIPs", href: "/services/mutual-funds-sips" },
          { label: "IPO Investments", href: "/services/ipo-investments", badge: "Primary" },
        ],
      },
      {
        eyebrow: "Alternates & Wealth",
        links: [
          { label: "Portfolio Management (PMS)", href: "/services/pms" },
          { label: "Alternative Funds (AIFs)", href: "/services/aif" },
          { label: "Fixed Income & Bonds", href: "/services/fixed-income-bonds" },
          { label: "Wealth Management", href: "/services/wealth-management" },
          { label: "Explore all 12 services", href: "/services" },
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
      alt: "Three Arrows Legacy wealth notebook and financial planning workspace",
    },
    imageCaption: "Structured wealth & market capabilities",
  },
  Pricing: {
    columns: [
      {
        eyebrow: "Account Tiers",
        links: [
          { label: "Investor Essential", href: "/pricing" },
          { label: "Advisory & Active", href: "/pricing", active: true, badge: "Popular" },
          { label: "HNI & Family Office", href: "/pricing" },
        ],
      },
      {
        eyebrow: "Onboarding & Details",
        links: [
          { label: "Open Demat Account", href: "/open-account" },
          { label: "Compare Brokerage Table", href: "/pricing" },
          { label: "Talk to an Advisor", href: "/contact" },
        ],
      },
    ],
    footerLinks: [{ label: "Statutory charges & tariff notice", href: "/pricing" }],
    image: {
      src: "/images/nav-pricing.svg",
      alt: "Transparent tariff schedule and stationery preview",
    },
    imageCaption: "Transparent tariffs aligned with your cadence",
  },
  Resources: {
    columns: [
      {
        eyebrow: "Investor Hub",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Downloads & KYC Forms", href: "/downloads" },
          { label: "FAQs & Investor Guide", href: "/faqs", badge: "Guide" },
        ],
      },
      {
        eyebrow: "Compliance & Support",
        links: [
          { label: "Regulatory Information", href: "/regulatory" },
          { label: "Investor Charter", href: "/regulatory#investor-charter" },
          { label: "Grievance Desk", href: "/regulatory#grievance-redressal" },
        ],
      },
    ],
    footerLinks: [{ label: "SEBI SCORES & SMART ODR", href: "/regulatory" }],
    image: {
      src: "/images/nav-resources.svg",
      alt: "Investor library, regulatory charter, and reading desk",
    },
    imageCaption: "Everything you need before you invest",
  },
};

const SHOW_PRICING_DEFAULT = false;

const ALL_DEFAULT_NAV_ITEMS: readonly NavbarItem[] = [
  { label: "Services", hasMenu: true },
  { label: "IPO Centre", hasMenu: false, href: "/ipo-centre" },
  { label: "Pricing", hasMenu: true },
  { label: "Resources", hasMenu: true },
  { label: "Contact", hasMenu: false, href: "/contact" },
];

const DEFAULT_NAV_ITEMS: readonly NavbarItem[] = ALL_DEFAULT_NAV_ITEMS.filter(
  (item) => SHOW_PRICING_DEFAULT || item.label !== "Pricing"
);

const LANGUAGES = [
  { code: "EN", label: "English" },
  { code: "HI", label: "हिन्दी" },
  { code: "GU", label: "ગુજરાતી" },
  { code: "MR", label: "मराठी" },
] as const;

const DEFAULT_SOCIALS = [
  { href: "/contact", label: "X", icon: FaXTwitter },
  { href: "/contact", label: "Instagram", icon: FaInstagram },
  { href: "/contact", label: "LinkedIn", icon: FaLinkedin },
  { href: "/contact", label: "YouTube", icon: FaYoutube },
  { href: "/contact", label: "Threads", icon: FaThreads },
  { href: "/contact", label: "WhatsApp", icon: FaWhatsapp },
];

export default function Navbar2({
  brandSlot,
  navItems = DEFAULT_NAV_ITEMS,
  megaMenus = DEFAULT_MEGA_MENUS,
  secondaryActionSlot,
  primaryActionSlot,
  mobileExtraActionSlot,
  showLanguageSwitcher = false,
  socials = DEFAULT_SOCIALS,
  sticky = true,
  activePath = "",
}: Navbar2Props) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("Services");
  const [langOpen, setLangOpen] = useState(false);
  const [language, setLanguage] = useState<(typeof LANGUAGES)[number]>(LANGUAGES[0]);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const wrapperRef = useRef<HTMLElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (!sticky) return;
    if (openMenu || langOpen || mobileOpen || latest < 56) {
      if (hiddenOnScroll) setHiddenOnScroll(false);
      return;
    }
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous + 5 && latest > 72) {
      if (!hiddenOnScroll) setHiddenOnScroll(true);
    } else if (latest < previous - 5) {
      if (hiddenOnScroll) setHiddenOnScroll(false);
    }
  });

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenuOnHover = (label: string) => {
    clearCloseTimer();
    setLangOpen(false);
    setOpenMenu(label);
  };

  const scheduleCloseMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 160);
  };

  const handleTriggerClick = (label: string, hasMenu: boolean) => {
    clearCloseTimer();
    if (!hasMenu) {
      setOpenMenu(null);
      return;
    }
    setLangOpen(false);
    setOpenMenu((current) => (current === label ? null : label));
  };

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [activePath]);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setLangOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      clearCloseTimer();
    };
  }, []);

  const activeMenu = openMenu ? megaMenus[openMenu] : null;

  return (
    <motion.header
      ref={wrapperRef}
      animate={
        sticky && !prefersReducedMotion
          ? {
              y: hiddenOnScroll ? "-125%" : "0%",
              opacity: hiddenOnScroll ? 0 : 1,
            }
          : undefined
      }
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`${
        sticky ? "fixed top-[36px] inset-x-0 z-[200]" : "relative z-[200]"
      } w-full pointer-events-none`}
    >
      <div
        className={`mx-auto w-full max-w-[1280px] px-3 sm:px-6 pt-2 sm:pt-2.5 ${
          hiddenOnScroll ? "pointer-events-none" : "pointer-events-auto"
        }`}
      >
        <motion.div
          layout
          onMouseLeave={scheduleCloseMenu}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[18px] sm:rounded-[22px] border border-[#e1e1e1]/90 bg-[#ffffff]/95 backdrop-blur-md shadow-[var(--shadow-xl)]"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-2 sm:gap-3 px-3 py-2 sm:px-6 sm:py-2.5">
            {/* Logo */}
            <div className="flex shrink-0 items-center min-w-0" onMouseEnter={scheduleCloseMenu}>
              {brandSlot ?? (
                <Link href="/" className="flex shrink-0 items-center gap-2">
                  <span className="text-[1.1rem] font-bold tracking-tight text-[#030302]">
                    Three Arrows Legacy
                  </span>
                </Link>
              )}
            </div>

            {/* Desktop Center Navigation Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1"
            >
              {navItems.map((item) => {
                const isOpen = openMenu === item.label;

                if (!item.hasMenu) {
                  const isActive = activePath === item.href;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onMouseEnter={() => {
                        clearCloseTimer();
                        setOpenMenu(null);
                      }}
                      onClick={() => handleTriggerClick(item.label, false)}
                      className={`relative inline-flex items-center rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors duration-200 whitespace-nowrap ${
                        isActive
                          ? "text-[#030302]"
                          : "text-[#41413f] hover:bg-[#fff3e7] hover:text-[#030302]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="navbarActivePill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#fde99b] shadow-[var(--shadow-subtle)]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </Link>
                  );
                }

                return (
                  <button
                    key={item.label}
                    type="button"
                    onMouseEnter={() => openMenuOnHover(item.label)}
                    onFocus={() => openMenuOnHover(item.label)}
                    onClick={() => handleTriggerClick(item.label, item.hasMenu)}
                    aria-expanded={isOpen}
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      isOpen
                        ? "bg-[#fde99b] text-[#030302] shadow-[var(--shadow-subtle)]"
                        : "text-[#41413f] hover:bg-[#fff3e7] hover:text-[#030302]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ease-out ${
                        isOpen ? "rotate-180 text-[#030302]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </nav>

            {/* Right Actions + Mobile Toggle */}
            <div
              className="flex shrink-0 items-center gap-1.5 sm:gap-2"
              onMouseEnter={scheduleCloseMenu}
            >
              {showLanguageSwitcher && (
                <div className="relative hidden sm:block" ref={langRef}>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      setLangOpen((v) => !v);
                    }}
                    aria-expanded={langOpen}
                    aria-label="Select language"
                    className={`flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      langOpen
                        ? "bg-[#efefef] text-[#030302]"
                        : "text-[#41413f] hover:bg-[#fff3e7] hover:text-[#030302]"
                    }`}
                  >
                    <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{language.code}</span>
                    <ChevronDown
                      className={`h-3 w-3 transition-transform duration-300 ${
                        langOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {langOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.97 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute right-0 top-full z-30 mt-2 w-48 overflow-hidden rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-1.5 shadow-[var(--shadow-md)]"
                      >
                        {LANGUAGES.map((lng) => (
                          <button
                            key={lng.code}
                            type="button"
                            onClick={() => {
                              setLanguage(lng);
                              setLangOpen(false);
                            }}
                            className="flex w-full items-center justify-between rounded-[12px] px-3 py-2 text-left text-sm font-medium text-[#030302] transition-colors hover:bg-[#fff3e7] cursor-pointer"
                          >
                            <span>
                              {lng.label}{" "}
                              <span className="text-[#41413f]">({lng.code})</span>
                            </span>
                            {lng.code === language.code && (
                              <Check className="h-4 w-4 text-[#030302]" />
                            )}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              <div className="hidden lg:flex items-center gap-2">
                {secondaryActionSlot}
                {primaryActionSlot ?? (
                  <Link
                    href="/open-account"
                    className="rounded-full bg-[#030302] px-4 py-2 text-[13px] font-semibold text-[#ffffff] transition-all duration-200 hover:bg-[#41413f] hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] whitespace-nowrap"
                  >
                    Open Demat
                  </Link>
                )}
              </div>

              {/* Tablet / Large Phone quick CTA */}
              <div className="hidden sm:flex lg:hidden items-center gap-2">
                {secondaryActionSlot}
                {primaryActionSlot}
              </div>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-[#e1e1e1] bg-[#f7f7f7] text-[#030302] hover:bg-[#fde99b] active:scale-95 transition-all cursor-pointer"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Desktop Expandable Side-by-Side Mega Dropdown */}
          <AnimatePresence initial={false}>
            {activeMenu && (
              <motion.div
                key={openMenu}
                onMouseEnter={clearCloseTimer}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="hidden lg:block overflow-hidden border-t border-[#efefef]"
              >
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_272px] gap-6 lg:gap-8 px-6 pb-5 pt-5"
                >
                  {activeMenu.columns.map((col, colIdx) => (
                    <div key={col.eyebrow} className="flex flex-col gap-3">
                      <span className="w-fit rounded-full bg-[#9bd8a9]/45 px-3 py-1 text-xs font-semibold text-[#030302]">
                        {col.eyebrow}
                      </span>
                      <ul className="flex flex-col gap-1">
                        {col.links.map((link, linkIdx) => (
                          <motion.li
                            key={link.label}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.24,
                              delay: colIdx * 0.04 + linkIdx * 0.028,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            <Link
                              href={link.href}
                              onClick={() => setOpenMenu(null)}
                              className={`group flex items-center justify-between gap-3 rounded-[14px] px-3 py-2 transition-all duration-200 hover:bg-[#fff3e7] hover:translate-x-1 ${
                                link.active ? "bg-[#fde99b]/35" : ""
                              }`}
                            >
                              <span className="flex items-center gap-2 font-serif-display text-[18px] leading-snug text-[#030302] group-hover:text-[#030302]">
                                <span>{link.label}</span>
                                {link.badge && (
                                  <span className="font-sans rounded-full bg-[#fde99b] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#030302]">
                                    {link.badge}
                                  </span>
                                )}
                              </span>
                              <ArrowRight
                                className="h-4 w-4 shrink-0 text-[#41413f] opacity-0 -translate-x-1.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#030302]"
                                aria-hidden="true"
                              />
                            </Link>
                          </motion.li>
                        ))}
                      </ul>

                      {colIdx === activeMenu.columns.length - 1 &&
                        activeMenu.footerLinks && (
                          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-3 border-t border-[#efefef]">
                            {activeMenu.footerLinks.map((item) => (
                              <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setOpenMenu(null)}
                                className="text-xs font-medium text-[#41413f] transition-colors hover:text-[#030302] hover:underline underline-offset-4"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        )}
                    </div>
                  ))}

                  {/* Side-by-Side Preview Card */}
                  <div className="group relative hidden h-56 w-[272px] flex-col justify-end overflow-hidden rounded-[18px] border border-[#e1e1e1] bg-[#fff3e7] shadow-[var(--shadow-md-2)] lg:flex">
                    <img
                      src={activeMenu.image.src}
                      alt={activeMenu.image.alt}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    {activeMenu.imageCaption && (
                      <div className="relative z-10 bg-gradient-to-t from-[#030302]/80 via-[#030302]/35 to-transparent p-4 pt-10">
                        <p className="text-sm font-medium text-[#ffffff]">
                          {activeMenu.imageCaption}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>

                {activeMenu.showSocials && (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#efefef] bg-[#f7f7f7]/75 px-6 py-3">
                    <div className="flex items-center gap-2">
                      {socials.map(({ href, label, icon: Icon }) => (
                        <Link
                          key={label}
                          href={href}
                          onClick={() => setOpenMenu(null)}
                          aria-label={label}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-[#41413f] transition-all duration-200 hover:bg-[#fde99b] hover:text-[#030302] hover:-translate-y-0.5"
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </Link>
                      ))}
                    </div>
                    <span className="text-xs font-medium text-[#41413f]">
                      Three Arrows Legacy • Nuvama Wealth – Franchise Partner
                    </span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Full-Screen Accordion Drawer */}
          <AnimatePresence initial={false}>
            {mobileOpen && (
              <motion.nav
                aria-label="Mobile Navigation"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="lg:hidden border-t border-[#efefef] overflow-hidden"
              >
                <div className="max-h-[calc(100dvh-118px)] overflow-y-auto px-4 py-4 space-y-2">
                  {navItems.map((item) => {
                    if (!item.hasMenu) {
                      const isActive = activePath === item.href;
                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between rounded-[14px] px-4 py-3 text-[15px] font-semibold min-h-[46px] transition-colors ${
                            isActive
                              ? "bg-[#fde99b] text-[#030302]"
                              : "bg-[#f7f7f7] text-[#030302] hover:bg-[#fff3e7]"
                          }`}
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="w-4 h-4 text-[#41413f]" />
                        </Link>
                      );
                    }

                    const menu = megaMenus[item.label];
                    const isExpanded = mobileExpanded === item.label;

                    return (
                      <div
                        key={item.label}
                        className="rounded-[16px] border border-[#e1e1e1] bg-[#ffffff] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpanded(isExpanded ? null : item.label)
                          }
                          aria-expanded={isExpanded}
                          className="w-full flex items-center justify-between px-4 py-3.5 text-[15px] font-semibold text-[#030302] min-h-[48px] cursor-pointer"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#41413f] transition-transform duration-200 ${
                              isExpanded ? "rotate-180 text-[#030302]" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && menu && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden border-t border-[#efefef] bg-[#fff3e7]/40 px-3 py-3 space-y-4"
                            >
                              {menu.columns.map((col) => (
                                <div key={col.eyebrow} className="space-y-1.5">
                                  <span className="inline-block rounded-full bg-[#9bd8a9]/45 px-2.5 py-0.5 text-[11px] font-semibold text-[#030302]">
                                    {col.eyebrow}
                                  </span>
                                  <ul className="space-y-1">
                                    {col.links.map((link) => (
                                      <li key={link.label}>
                                        <Link
                                          href={link.href}
                                          onClick={() => setMobileOpen(false)}
                                          className="flex items-center justify-between rounded-[12px] px-3 py-2.5 text-sm font-medium text-[#030302] hover:bg-[#ffffff] active:bg-[#fde99b]/40 min-h-[42px]"
                                        >
                                          <span className="flex items-center gap-2">
                                            <span>{link.label}</span>
                                            {link.badge && (
                                              <span className="rounded-full bg-[#fde99b] px-2 py-0.5 text-[10px] font-bold uppercase text-[#030302]">
                                                {link.badge}
                                              </span>
                                            )}
                                          </span>
                                          <ArrowRight className="w-3.5 h-3.5 text-[#41413f]" />
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}

                  {/* Mobile Actions */}
                  <div className="pt-3 border-t border-[#efefef] space-y-2.5">
                    {mobileExtraActionSlot && (
                      <div onClick={() => setMobileOpen(false)}>
                        {mobileExtraActionSlot}
                      </div>
                    )}
                    <div onClick={() => setMobileOpen(false)}>
                      <Link
                        href="/open-account"
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#030302] text-[#ffffff] px-5 py-3.5 text-sm font-semibold shadow-[var(--shadow-md)]"
                      >
                        <span>Open Demat Account</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>

                    <div className="flex items-center justify-center gap-2 pt-2">
                      {socials.map(({ href, label, icon: Icon }) => (
                        <Link
                          key={label}
                          href={href}
                          onClick={() => setMobileOpen(false)}
                          aria-label={label}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e1e1e1] bg-[#f7f7f7] text-[#41413f] hover:bg-[#fde99b] hover:text-[#030302]"
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.header>
  );
}
