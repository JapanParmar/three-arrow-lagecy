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
      className="inline-flex items-center gap-2.5 group shrink-0"
      aria-label="Three Arrow Legacy — Home"
    >
      <div
        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-[12px] sm:rounded-[14px] flex items-center justify-center shrink-0 craft-transition shadow-[var(--shadow-subtle)] ${
          dark
            ? "bg-[#fde99b] text-[#030302]"
            : "bg-[#030302] text-[#fff3e7] group-hover:bg-[#41413f]"
        }`}
        aria-hidden="true"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 18V10M6 10L3.5 12.5M6 10L8.5 12.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 18V5.5M12 5.5L9.5 8M12 5.5L14.5 8"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 18V8.5M18 8.5L15.5 11M18 8.5L20.5 11"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`text-[15px] sm:text-[16px] font-bold tracking-[-0.02em] whitespace-nowrap ${
            dark ? "text-[#ffffff]" : "text-[#030302]"
          }`}
        >
          Three Arrow Legacy
        </span>
        {showSubtext && (
          <span
            className={`mt-1 text-[10px] sm:text-[11px] font-medium tracking-[0.01em] whitespace-nowrap ${
              compactSubtextOnTablet ? "hidden xl:block" : "block"
            } ${dark ? "text-[#bebbba]" : "text-[#41413f]"}`}
          >
            Nuvama Wealth – Franchise Partner
          </span>
        )}
      </div>
    </Link>
  );
}
