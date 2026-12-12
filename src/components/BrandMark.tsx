import Image from "next/image";
import Link from "next/link";

interface BrandMarkProps {
  dark?: boolean;
  showSubtext?: boolean;
  compactSubtextOnTablet?: boolean;
}

export function BrandMark({
  dark = false,
  showSubtext = true,
  compactSubtextOnTablet = false,
}: BrandMarkProps) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 sm:gap-2.5 group shrink-0 min-w-0"
      aria-label="Three Arrows Legacy — Home"
    >
      <div
        className={`w-9 h-9 sm:w-11 sm:h-11 rounded-[11px] sm:rounded-[14px] flex items-center justify-center shrink-0 craft-transition overflow-hidden p-1 shadow-[var(--shadow-subtle)] ${
          dark
            ? "bg-[#ffffff] border border-[#ffffff]/20"
            : "bg-[#ffffff] border border-[#e1e1e1] group-hover:border-[#030302]/30 group-hover:scale-[1.03]"
        }`}
      >
        <Image
          src="/images/three-arrows-mark.png"
          alt="Three Arrows Legacy Logo"
          width={44}
          height={44}
          className="w-full h-full object-contain"
          priority
        />
      </div>

      <div className="flex flex-col leading-none min-w-0">
        <span
          className={`text-[14px] sm:text-[16px] font-bold tracking-[-0.02em] whitespace-nowrap ${
            dark ? "text-[#ffffff]" : "text-[#030302]"
          }`}
        >
          Three Arrows Legacy
        </span>
        {showSubtext && (
          <span
            className={`mt-0.5 sm:mt-1 text-[9.5px] sm:text-[11px] font-medium tracking-[0.01em] whitespace-nowrap truncate ${
              compactSubtextOnTablet ? "hidden sm:block md:hidden xl:block" : "block"
            } ${dark ? "text-[#bebbba]" : "text-[#41413f]"}`}
          >
            Nuvama Wealth – Franchise Partner
          </span>
        )}
      </div>
    </Link>
  );
}
