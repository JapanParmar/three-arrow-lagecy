import Link from "next/link";
import { TornPaperEdge } from "@/components/ScrapbookElements";

export default function NotFound() {
  return (
    <div className="bg-[#fff3e7]">
      <section className="bg-craft-hero pt-28 pb-4 overflow-hidden">
        <TornPaperEdge fill="#fff3e7" />
      </section>
      <section className="py-20 md:py-28">
        <div className="craft-shell max-w-2xl text-center">
          <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-8 md:p-12 shadow-[var(--shadow-xl)]">
            <span className="inline-block rounded-full bg-[#fde99b] px-3.5 py-1 text-xs font-semibold text-[#030302]">
              404 — Page Not Found
            </span>
            <h1 className="mt-4 craft-heading text-[#030302]">
              This page could not be located.
            </h1>
            <p className="mt-4 text-base text-[#41413f] leading-relaxed">
              Explore our homepage, investment services, IPO Centre, or reach an advisor directly.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="rounded-full bg-[#030302] text-[#ffffff] px-6 py-3 text-sm font-medium hover:bg-[#41413f] craft-transition"
              >
                Return Home
              </Link>
              <Link
                href="/services"
                className="rounded-[14px] border border-[#e1e1e1] bg-[#f7f7f7] text-[#030302] px-6 py-3 text-sm font-medium hover:bg-[#efefef] craft-transition"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
