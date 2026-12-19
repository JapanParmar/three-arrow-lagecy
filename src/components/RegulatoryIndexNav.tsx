"use client";

import { useEffect, useState } from "react";

interface NavSection {
  id: string;
  label: string;
  title: string;
}

export function RegulatoryIndexNav({ sections }: { sections: NavSection[] }) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="Regulatory Sections" className="mt-4 space-y-2">
      {sections.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className={`block rounded-[14px] border px-4 py-2.5 text-sm font-medium craft-transition ${
              isActive
                ? "border-[#030302] bg-[#fde99b]/70 text-[#030302] shadow-[var(--shadow-subtle)] translate-x-1"
                : "border-[#e1e1e1] bg-[#f7f7f7] text-[#030302] hover:bg-[#fff3e7]"
            }`}
          >
            {sec.label} — {sec.title.split(" ")[0]}
            {sec.title.split(" ")[1] ? ` ${sec.title.split(" ")[1]}` : ""}
          </a>
        );
      })}
    </nav>
  );
}
