"use client";

import { HelpCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { brokerageComparisonRows } from "@/data/pricing";

export function PricingTableInteractive() {
  const [openTooltip, setOpenTooltip] = useState<string | null>(null);

  return (
    <>
      {/* Mobile Stacked Comparison Cards (No Sideways Table Scroll) */}
      <div className="md:hidden space-y-4">
        {brokerageComparisonRows.map((row) => {
          const isOpen = openTooltip === row.feature;
          return (
            <div
              key={row.feature}
              className="rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-4 shadow-[var(--shadow-md-2)] space-y-3"
            >
              <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-[#efefef]">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[#41413f] block">
                    {row.category}
                  </span>
                  <h3 className="text-[15px] font-bold text-[#030302]">{row.feature}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenTooltip(isOpen ? null : row.feature)}
                  aria-expanded={isOpen}
                  aria-label={`About ${row.feature}`}
                  className="w-8 h-8 rounded-full bg-[#f7f7f7] border border-[#e1e1e1] flex items-center justify-center text-[#41413f] hover:text-[#0087ff] shrink-0 cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                </button>
              </div>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden rounded-[12px] bg-[#fff3e7] border border-[#e1e1e1] px-3 py-2 text-xs leading-5 text-[#41413f]"
                  >
                    {row.tooltip}
                  </motion.p>
                )}
              </AnimatePresence>

              <dl className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-3 rounded-[12px] bg-[#f7f7f7] px-3 py-2">
                  <dt className="font-medium text-[#41413f]">Investor Essential</dt>
                  <dd className="font-semibold text-[#030302] text-right">{row.standard}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-[12px] bg-[#fde99b]/45 border border-[#fde99b] px-3 py-2">
                  <dt className="font-semibold text-[#030302]">Advisory &amp; Active</dt>
                  <dd className="font-bold text-[#030302] text-right">{row.wealth}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-[12px] bg-[#f7f7f7] px-3 py-2">
                  <dt className="font-medium text-[#41413f]">HNI &amp; Family Office</dt>
                  <dd className="font-semibold text-[#030302] text-right">{row.institutional}</dd>
                </div>
              </dl>
            </div>
          );
        })}
      </div>

      {/* Desktop / Tablet Full Comparison Table */}
      <div className="hidden md:block rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] shadow-[var(--shadow-xl)] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[720px]">
          <thead>
            <tr className="border-b border-[#efefef] bg-[#f7f7f7]">
              <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wide text-[#030302] w-[34%]">
                Tariff &amp; Schedule Item
              </th>
              <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wide text-[#030302] w-[22%]">
                Investor Essential
              </th>
              <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wide text-[#030302] bg-[#fde99b]/45 w-[22%]">
                Advisory &amp; Active
              </th>
              <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wide text-[#030302] w-[22%]">
                HNI &amp; Family Office
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#efefef] text-sm">
            {brokerageComparisonRows.map((row) => {
              const isOpen = openTooltip === row.feature;
              return (
                <tr key={row.feature} className="hover:bg-[#fff3e7]/60 craft-transition">
                  <td className="py-4 px-5 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs text-[#41413f] block">{row.category}</span>
                        <span className="font-semibold text-[#030302]">{row.feature}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setOpenTooltip(isOpen ? null : row.feature)}
                        aria-expanded={isOpen}
                        aria-label={`About ${row.feature}`}
                        className="text-[#41413f] hover:text-[#0087ff] cursor-help shrink-0 mt-1"
                      >
                        <HelpCircle className="w-4 h-4" />
                      </button>
                    </div>
                    {isOpen && (
                      <p className="mt-2 rounded-[12px] bg-[#fff3e7] border border-[#e1e1e1] px-3 py-2 text-xs text-[#41413f]">
                        {row.tooltip}
                      </p>
                    )}
                  </td>
                  <td className="py-4 px-5 text-[#41413f] align-top">{row.standard}</td>
                  <td className="py-4 px-5 font-semibold text-[#030302] bg-[#fde99b]/20 align-top">
                    {row.wealth}
                  </td>
                  <td className="py-4 px-5 text-[#41413f] align-top">{row.institutional}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
