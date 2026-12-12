"use client";

import { Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { FaqItem } from "@/data/faqs";

interface FaqAccordionProps {
  items: FaqItem[];
  defaultOpenFirst?: boolean;
}

export function FaqAccordion({ items, defaultOpenFirst = true }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenFirst && items.length > 0 ? items[0].id : null
  );

  return (
    <div className="divide-y divide-[#efefef]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-6 text-left group cursor-pointer"
            >
              <span className="text-[17px] md:text-[18px] font-medium text-[#030302] group-hover:text-[#41413f] craft-transition">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 craft-transition ${
                  isOpen
                    ? "bg-[#030302] text-[#ffffff]"
                    : "bg-[#efefef] text-[#030302] group-hover:bg-[#fde99b]"
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pr-10 text-[15px] md:text-[16px] leading-relaxed text-[#41413f]">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
