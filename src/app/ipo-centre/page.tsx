"use client";

import { ArrowRight, Calendar, ExternalLink, RefreshCw, Search, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { IpoRecord, IpoStatus } from "@/app/api/ipo/route";
import { DematActionButton } from "@/components/DematActionButton";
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
        error: "Unable to query IPO data service.",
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
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#D6DCE5] bg-[#F5F7FA] py-14 md:py-20 bg-hairline-grid">
        <div className="tal-shell">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <span className="font-mono-micro text-[#174EA6]">PRIMARY CAPITAL MARKETS HUB</span>
              <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#0B1F3A]">
                IPO Centre
              </h1>
              <p className="mt-4 text-lg leading-7 text-[#525B6C]">
                Track Open, Upcoming, and Recently Closed Mainboard &amp; SME public issues, inspect
                issue parameters, and submit UPI/ASBA applications through your Three Arrow Legacy
                Demat account.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <DematActionButton label="Open Demat for IPOs" variant="gold" />
              <button
                type="button"
                onClick={fetchIpos}
                disabled={loading}
                className="inline-flex items-center gap-2 border border-[#0B1F3A] bg-white px-5 py-4 font-mono-micro text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white tal-transition-micro cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                <span>Refresh Issues</span>
              </button>
            </div>
          </div>

          {/* Tabs + Search */}
          <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[#D6DCE5] bg-white p-2">
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="IPO Status Tabs">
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
                    className={`px-4 py-2.5 font-mono-micro tal-transition-micro cursor-pointer ${
                      isSelected
                        ? "bg-[#0B1F3A] text-white"
                        : "text-[#525B6C] hover:bg-[#F5F7FA] hover:text-[#0B1F3A]"
                    }`}
                  >
                    {tab.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="relative md:w-72">
              <Search
                className="w-4 h-4 text-[#525B6C] absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by company name..."
                aria-label="Filter IPOs by company name"
                className="w-full h-10 pl-9 pr-3 border border-[#D6DCE5] text-sm text-[#0B1F3A] focus:border-[#174EA6] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* IPO Grid / Honest Feed Status */}
      <section className="py-16 border-b border-[#D6DCE5]">
        <div className="tal-shell">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="border border-[#D6DCE5] p-6 animate-pulse h-64 bg-[#F5F7FA]" />
              ))}
            </div>
          ) : data?.configured && filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((ipo) => (
                <article
                  key={ipo.id}
                  className="border border-[#D6DCE5] bg-white p-6 flex flex-col justify-between hover:border-[#0B1F3A] tal-transition-micro"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E7ECF2]">
                      <span className="font-mono-micro text-[#174EA6]">
                        {ipo.category} • {ipo.exchange}
                      </span>
                      <span className="border border-[#0B1F3A] px-2 py-0.5 font-mono-micro text-[#0B1F3A]">
                        {ipo.status}
                      </span>
                    </div>

                    <h2 className="mt-4 text-xl font-semibold text-[#0B1F3A]">{ipo.companyName}</h2>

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
                          <dt className="text-[#525B6C]">{k}</dt>
                          <dd className="font-medium text-[#0B1F3A] text-right">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#D6DCE5] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedIpo(ipo)}
                      className="font-mono-micro text-[#0B1F3A] hover:text-[#174EA6] cursor-pointer"
                    >
                      View Details →
                    </button>
                    <Link
                      href={`/contact?service=${encodeURIComponent(`IPO: ${ipo.companyName}`)}`}
                      className="bg-[#0B1F3A] text-white px-4 py-2 font-mono-micro hover:bg-[#174EA6] tal-transition-micro"
                    >
                      Apply / Contact
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="border border-[#D6DCE5] bg-white p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7">
                <span className="inline-block border border-[#C9A34A] bg-[#FBF7EC] px-3 py-1 font-mono-micro text-[#0B1F3A]">
                  {data?.configured ? "NO ISSUES MATCHING FILTER" : "LIVE IPO DATA FEED NOT CONFIGURED"}
                </span>
                <h2 className="mt-3 text-2xl md:text-3xl font-semibold text-[#0B1F3A]">
                  {data?.configured
                    ? `No ${activeTab} IPOs found right now.`
                    : "Authorised IPO Data Source Required"}
                </h2>
                <p className="mt-3 text-base leading-7 text-[#525B6C]">
                  {data?.configured
                    ? "Check back shortly or switch between Open, Upcoming, and Recently Closed tabs."
                    : data?.error ||
                      data?.message ||
                      "Three Arrow Legacy does not fabricate IPO dates, price bands, lot sizes, or listing schedules. Connect an authorised exchange or Nuvama IPO feed via IPO_API_URL in your environment configuration."}
                </p>

                <div className="mt-6 border border-[#D6DCE5] bg-[#F5F7FA] p-5">
                  <p className="font-mono-micro text-[#174EA6] mb-3">
                    SUPPORTED ISSUE FIELDS WHEN CONNECTED
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono text-[#0B1F3A]">
                    {[
                      "Company Name",
                      "Opening Date",
                      "Closing Date",
                      "Price Band",
                      "Lot Size",
                      "Issue Size",
                      "Listing Date",
                      "IPO Status",
                    ].map((field) => (
                      <div key={field} className="bg-white border border-[#D6DCE5] px-3 py-2">
                        {field}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 border border-[#0B1F3A] bg-[#0B1F3A] text-white p-7 flex flex-col justify-between bg-dot-grid-dark">
                <div>
                  <span className="font-mono-micro text-[#C9A34A]">VERIFIED EXCHANGE PORTALS</span>
                  <h3 className="mt-2 text-xl font-semibold text-white">
                    Verify Live Public Issues Directly
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/80">
                    Access official exchange IPO calendars or reach our IPO desk for UPI / ASBA
                    application support.
                  </p>
                </div>

                <div className="mt-6 space-y-3">
                  <a
                    href={siteConfig.urls.nseIpoPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[#213757] bg-[#071528] px-4 py-3 text-xs font-mono uppercase tracking-[0.05em] text-white hover:border-[#C9A34A]"
                  >
                    <span>NSE India — All Upcoming &amp; Active IPOs</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#C9A34A]" />
                  </a>
                  <a
                    href={siteConfig.urls.bseIpoPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[#213757] bg-[#071528] px-4 py-3 text-xs font-mono uppercase tracking-[0.05em] text-white hover:border-[#C9A34A]"
                  >
                    <span>BSE India — Public Issue Desk</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#C9A34A]" />
                  </a>
                  <Link
                    href="/contact?service=IPO+Investments"
                    className="flex items-center justify-between bg-[#C9A34A] text-[#0B1F3A] px-4 py-3.5 text-xs font-mono uppercase tracking-[0.05em] font-semibold hover:bg-white tal-transition-micro"
                  >
                    <span>Contact Three Arrow IPO Desk</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* How to Apply for IPOs */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="tal-shell">
          <span className="font-mono-micro text-[#174EA6]">UPI &amp; ASBA WORKFLOW</span>
          <h2 className="mt-2 text-3xl font-semibold text-[#0B1F3A]">
            Applying for an IPO via Three Arrow Legacy
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                step: "01",
                title: "Active Demat Account",
                desc: "Ensure your 2-in-1 Demat & Trading account is open and KYC-verified prior to issue closing.",
              },
              {
                step: "02",
                title: "Select Category & Bid",
                desc: "Choose Retail (up to ₹2L), sNII (₹2L–₹10L), or bNII (>₹10L via ASBA) and enter cut-off or limit price.",
              },
              {
                step: "03",
                title: "Approve UPI / Bank Mandate",
                desc: "Accept the mandate before the exchange cut-off; funds remain blocked until allotment.",
              },
            ].map((item) => (
              <div key={item.step} className="border border-[#D6DCE5] bg-white p-6">
                <div className="flex items-center gap-2 text-[#174EA6] font-mono-micro">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>STEP {item.step}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#0B1F3A]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#525B6C]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IPO Detail Drawer/Modal */}
      {selectedIpo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedIpo.companyName}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-[#0B1F3A]/65 p-4"
        >
          <div className="w-full max-w-xl border border-[#D6DCE5] bg-white p-6 md:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#D6DCE5] pb-4">
              <div>
                <span className="font-mono-micro text-[#174EA6]">
                  {selectedIpo.category} • {selectedIpo.exchange}
                </span>
                <h3 className="mt-1 text-2xl font-semibold text-[#0B1F3A]">
                  {selectedIpo.companyName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIpo(null)}
                aria-label="Close IPO Details"
                className="p-2 border border-[#D6DCE5] hover:bg-[#F5F7FA] cursor-pointer"
              >
                <X className="w-4 h-4 text-[#0B1F3A]" />
              </button>
            </div>

            {selectedIpo.summary && (
              <p className="mt-4 text-sm leading-6 text-[#525B6C]">{selectedIpo.summary}</p>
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
                <div key={k} className="border border-[#D6DCE5] p-3 bg-[#F5F7FA]">
                  <dt className="font-mono-micro text-[#525B6C]">{k}</dt>
                  <dd className="mt-1 font-semibold text-[#0B1F3A]">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <DematActionButton label="Apply via Demat Portal" variant="gold" />
              <Link
                href={`/contact?service=${encodeURIComponent(`IPO: ${selectedIpo.companyName}`)}`}
                className="inline-flex items-center justify-center px-5 py-3 border border-[#0B1F3A] text-sm font-medium text-[#0B1F3A] hover:bg-[#F5F7FA]"
              >
                Request IPO Assistance
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
