"use client";

import { ArrowRight, Calendar, ExternalLink, RefreshCw, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { IpoRecord, IpoStatus } from "@/app/api/ipo/route";
import { DematActionButton } from "@/components/DematActionButton";
import { HeroEntrance, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import { TornPaperEdge } from "@/components/ScrapbookElements";
import { HeroCanvasField } from "@/components/motion/HeroCanvasField";
import { SplitText } from "@/components/motion/SplitText";
import { TiltCard } from "@/components/motion/TiltCard";
import { siteConfig } from "@/config/siteConfig";

interface IpoApiResponse {
  configured: boolean;
  ipos: IpoRecord[];
  message?: string;
  error?: string;
}

const tabs: Array<{ id: IpoStatus; label: string }> = [
  { id: "open", label: "Open IPOs" },
  { id: "upcoming", label: "Upcoming IPOs" },
  { id: "closed", label: "Recently Closed IPOs" },
];

export default function IpoCentrePage() {
  const [activeTab, setActiveTab] = useState<IpoStatus>("open");
  const [search, setSearch] = useState("");
  const [data, setData] = useState<IpoApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedIpo, setSelectedIpo] = useState<IpoRecord | null>(null);

  const fetchIpos = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ipo", { cache: "no-store" });
      const json: IpoApiResponse = await res.json();
      setData(json);
    } catch {
      setData({
        configured: false,
        ipos: [],
        error: "Unable to query live IPO data service right now.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchIpos();
  }, [fetchIpos]);

  const filtered = (data?.ipos || []).filter(
    (ipo) =>
      ipo.status === activeTab &&
      ipo.companyName.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="bg-[#fff3e7]">
      {/* Header */}
      <section className="relative bg-craft-hero pt-28 md:pt-32 overflow-hidden">
        <HeroCanvasField variant="sky" />
        <div className="craft-shell pb-14 md:pb-20 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <HeroEntrance delay={0}>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#ffffff]/85 border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
                  <span className="w-2 h-2 rounded-full bg-[#0b6e27] animate-pulse" aria-hidden="true" />
                  Primary Capital Markets Hub • Live NSE Feed
                </span>
              </HeroEntrance>
              <SplitText
                as="h1"
                text="IPO Centre"
                trigger="mount"
                delay={0.1}
                className="mt-4 craft-heading-lg text-[#030302]"
              />
              <HeroEntrance delay={0.16}>
                <p className="mt-4 text-[18px] leading-relaxed text-[#41413f]">
                  Track Open, Upcoming, and Recently Closed Mainboard &amp; SME public issues,
                  inspect issue parameters, and submit UPI/ASBA applications through your Three
                  Arrows Legacy Demat account.
                </p>
              </HeroEntrance>
            </div>
            <HeroEntrance delay={0.22} className="flex flex-wrap gap-3">
              <DematActionButton label="Open Demat for IPOs" variant="pill" />
              <button
                type="button"
                onClick={fetchIpos}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-[14px] border border-[#e1e1e1] bg-[#ffffff] px-5 py-3.5 text-sm font-medium text-[#030302] hover:bg-[#efefef] hover:shadow-[var(--shadow-sm)] craft-transition cursor-pointer"
              >
                <RefreshCw
                  className={`w-4 h-4 text-[#0087ff] ${loading ? "animate-spin" : ""}`}
                />
                <span>Refresh Issues</span>
              </button>
            </HeroEntrance>
          </div>

          {/* Tabs + Search */}
          <HeroEntrance delay={0.28}>
            <div className="mt-8 sm:mt-10 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-2.5 shadow-[var(--shadow-md)]">
              <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-1.5" role="tablist" aria-label="IPO Status Tabs">
                {tabs.map((tab) => {
                  const isSelected = activeTab === tab.id;
                  const count = (data?.ipos || []).filter((i) => i.status === tab.id).length;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative rounded-[12px] sm:rounded-full px-2 sm:px-4 py-2 text-[11px] sm:text-sm font-medium text-center craft-transition cursor-pointer ${
                        isSelected
                          ? "text-[#ffffff]"
                          : "text-[#41413f] hover:bg-[#efefef] hover:text-[#030302]"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="ipoTabPill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-[12px] sm:rounded-full bg-[#030302]"
                        />
                      )}
                      <span className="relative z-10">
                        {tab.label.replace("Recently ", "")} ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative md:w-72">
                <Search
                  className="w-4 h-4 text-[#41413f] absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter by company name..."
                  aria-label="Filter IPOs by company name"
                  className="w-full h-10 pl-10 pr-3.5 rounded-[14px] border border-[#e1e1e1] bg-[#f7f7f7] text-base sm:text-sm text-[#030302] focus:bg-[#ffffff] focus:border-[#030302] focus:outline-none"
                />
              </div>
            </div>
          </HeroEntrance>
        </div>
        <TornPaperEdge fill="#fff3e7" />
      </section>

      {/* IPO Grid */}
      <section className="py-16 md:py-24">
        <div className="craft-shell">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="rounded-[24px] border border-[#e1e1e1] p-6 animate-pulse h-64 bg-[#ffffff]"
                />
              ))}
            </div>
          ) : data?.configured && filtered.length > 0 ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTab}-${search}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filtered.map((ipo, idx) => (
                  <motion.div
                    key={ipo.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full"
                  >
                    <TiltCard
                      maxTilt={4}
                      cursorLabel="Inspect"
                      className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] shadow-[var(--shadow-xl)] craft-transition h-full"
                    >
                      <article className="relative z-10 p-6 md:p-7 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#efefef]">
                        <span className="text-xs font-semibold text-[#41413f]">
                          {ipo.category} • {ipo.exchange}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase text-[#030302] ${
                            ipo.status === "open"
                              ? "bg-[#9bd8a9]/55"
                              : ipo.status === "upcoming"
                              ? "bg-[#fde99b]/70"
                              : "bg-[#efefef]"
                          }`}
                        >
                          {ipo.status}
                        </span>
                      </div>

                      <h2 className="mt-4 font-sans text-xl font-bold text-[#030302]">
                        {ipo.companyName}
                      </h2>
                      {ipo.summary && (
                        <p className="mt-1 text-xs font-medium text-[#0087ff]">{ipo.summary}</p>
                      )}

                      <dl className="mt-4 space-y-2.5 text-sm">
                        {[
                          ["Opening Date", ipo.openDate],
                          ["Closing Date", ipo.closeDate],
                          ["Price Band", ipo.priceBand],
                          ["Lot Size", ipo.lotSize],
                          ["Issue Size", ipo.issueSize],
                          ["Listing Date", ipo.listingDate],
                        ].map(([k, v]) => (
                          <div key={k} className="flex items-center justify-between gap-4">
                            <dt className="text-[#41413f]">{k}</dt>
                            <dd className="font-semibold text-[#030302] text-right">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#efefef] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedIpo(ipo)}
                        className="text-sm font-semibold text-[#0087ff] hover:underline cursor-pointer"
                      >
                        View Details →
                      </button>
                      <Link
                        href={`/contact?service=${encodeURIComponent(`IPO: ${ipo.companyName}`)}`}
                        className="rounded-full bg-[#030302] text-[#ffffff] px-4 py-2 text-xs font-medium hover:bg-[#41413f] craft-transition"
                      >
                        Apply / Contact
                      </Link>
                    </div>
                      </article>
                    </TiltCard>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          ) : (
            <Reveal>
              <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-8 md:p-10 shadow-[var(--shadow-xl)] grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7">
                  <span className="inline-block rounded-full bg-[#fde99b] px-3.5 py-1 text-xs font-semibold text-[#030302]">
                    {data?.configured
                      ? "No Issues Matching Filter"
                      : "Live Exchange Feed Temporarily Unavailable"}
                  </span>
                  <h2 className="mt-4 craft-heading-sm text-[#030302]">
                    {data?.configured
                      ? `No ${activeTab} IPOs match your filter right now.`
                      : "Official Exchange IPO Portals"}
                  </h2>
                  <p className="mt-3 text-base leading-7 text-[#41413f]">
                    {data?.configured
                      ? "Check back shortly, clear your search filter, or switch between Open, Upcoming, and Recently Closed tabs."
                      : data?.error ||
                        "We could not reach the live NSE IPO schedule just now. Click Refresh Issues above or verify active issues directly on NSE and BSE."}
                  </p>
                </div>

                <div className="lg:col-span-5 rounded-[20px] bg-[#030302] text-[#ffffff] p-7 flex flex-col justify-between shadow-[var(--shadow-md)]">
                  <div>
                    <span className="inline-block rounded-full bg-[#9bd8a9]/25 px-3 py-1 text-xs font-semibold text-[#9bd8a9]">
                      Verified Exchange Portals
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-[#ffffff]">
                      Verify Live Public Issues Directly
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#bebbba]">
                      Access official exchange IPO calendars or reach our IPO desk for UPI / ASBA
                      application support.
                    </p>
                  </div>

                  <div className="mt-6 space-y-3">
                    <a
                      href={siteConfig.urls.nseIpoPortal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-[14px] border border-[#ffffff]/20 bg-[#41413f]/30 px-4 py-3 text-xs font-medium text-[#ffffff] hover:border-[#fde99b] craft-transition"
                    >
                      <span>NSE India — All Upcoming &amp; Active IPOs</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#fde99b]" />
                    </a>
                    <a
                      href={siteConfig.urls.bseIpoPortal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-[14px] border border-[#ffffff]/20 bg-[#41413f]/30 px-4 py-3 text-xs font-medium text-[#ffffff] hover:border-[#fde99b] craft-transition"
                    >
                      <span>BSE India — Public Issue Desk</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#fde99b]" />
                    </a>
                    <Link
                      href="/contact?service=IPO+Investments"
                      className="flex items-center justify-between rounded-full bg-[#fde99b] text-[#030302] px-5 py-3.5 text-xs font-semibold hover:bg-[#9bd8a9] craft-transition"
                    >
                      <span>Contact Three Arrows IPO Desk</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* How to Apply for IPOs */}
      <section className="py-12 md:py-20">
        <div className="craft-shell">
          <Reveal>
            <span className="inline-block rounded-full bg-[#b8caf5]/65 px-3.5 py-1 text-xs font-semibold text-[#030302]">
              UPI &amp; ASBA Workflow
            </span>
            <h2 className="mt-3 craft-heading-sm text-[#030302]">
              Applying for an IPO via Three Arrows Legacy
            </h2>
          </Reveal>
          <StaggerGroup className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                step: "01",
                bg: "bg-[#9bd8a9]/45",
                title: "Active Demat Account",
                desc: "Ensure your 2-in-1 Demat & Trading account is open and KYC-verified prior to issue closing.",
              },
              {
                step: "02",
                bg: "bg-[#fde99b]/65",
                title: "Select Category & Bid",
                desc: "Choose Retail (up to ₹2L), sNII (₹2L–₹10L), or bNII (>₹10L via ASBA) and enter cut-off or limit price.",
              },
              {
                step: "03",
                bg: "bg-[#b8caf5]/55",
                title: "Approve UPI / Bank Mandate",
                desc: "Accept the mandate before the exchange cut-off; funds remain blocked until allotment.",
              },
            ].map((item) => (
              <StaggerItem
                key={item.step}
                hoverLift
                className="rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-6 shadow-[var(--shadow-md-2)]"
              >
                <div
                  className={`inline-flex items-center gap-2 rounded-full ${item.bg} px-3 py-1 text-xs font-semibold text-[#030302]`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Step {item.step}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#030302]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#41413f]">{item.desc}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* IPO Detail Modal */}
      <AnimatePresence>
        {selectedIpo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedIpo(null);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedIpo.companyName}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-[#030302]/45 backdrop-blur-xs p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-xl max-h-[90dvh] overflow-y-auto rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-5 sm:p-6 md:p-8 shadow-[var(--shadow-xl)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#efefef] pb-4">
                <div>
                  <span className="inline-block rounded-full bg-[#9bd8a9]/45 px-3 py-0.5 text-xs font-semibold text-[#030302]">
                    {selectedIpo.category} • {selectedIpo.exchange}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-[#030302]">
                    {selectedIpo.companyName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIpo(null)}
                  aria-label="Close IPO Details"
                  className="w-9 h-9 rounded-full border border-[#e1e1e1] bg-[#f7f7f7] flex items-center justify-center hover:bg-[#efefef] cursor-pointer"
                >
                  <X className="w-4 h-4 text-[#030302]" />
                </button>
              </div>

              {selectedIpo.summary && (
                <p className="mt-4 text-sm leading-6 text-[#41413f]">{selectedIpo.summary}</p>
              )}

              <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                {[
                  ["Open Date", selectedIpo.openDate],
                  ["Close Date", selectedIpo.closeDate],
                  ["Price Band", selectedIpo.priceBand],
                  ["Lot Size", selectedIpo.lotSize],
                  ["Issue Size", selectedIpo.issueSize],
                  ["Listing Date", selectedIpo.listingDate],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-[14px] border border-[#e1e1e1] p-3 bg-[#f7f7f7]">
                    <dt className="text-xs font-medium text-[#41413f]">{k}</dt>
                    <dd className="mt-1 font-bold text-[#030302]">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <DematActionButton label="Apply via Demat Portal" variant="pill" />
                <Link
                  href={`/contact?service=${encodeURIComponent(`IPO: ${selectedIpo.companyName}`)}`}
                  className="inline-flex items-center justify-center rounded-[14px] px-5 py-3 border border-[#e1e1e1] bg-[#f7f7f7] text-sm font-medium text-[#030302] hover:bg-[#efefef] craft-transition"
                >
                  Request IPO Assistance
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
