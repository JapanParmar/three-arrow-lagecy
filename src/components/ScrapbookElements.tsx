import React from "react";

interface TornEdgeProps {
  fill?: string;
  flip?: boolean;
  className?: string;
}

/**
 * Organic torn-paper SVG edge for Craft-style scrapbook collage transitions.
 */
export function TornPaperEdge({
  fill = "#fff3e7",
  flip = false,
  className = "",
}: TornEdgeProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none pointer-events-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-6 sm:h-9 md:h-11 block"
      >
        <path
          d="M0 44V19.5L26 24.5L58 14L93 22.5L131 11L168 23L204 15.5L247 26L289 12.5L331 21L370 13.5L414 25L456 14.5L499 23.5L542 10.5L584 22L626 16L669 27L712 12L755 21.5L798 14L841 25.5L883 13L927 22.5L969 11.5L1012 24L1056 15L1098 25.5L1141 13.5L1185 21.5L1227 12.5L1271 23L1314 14.5L1358 24.5L1399 16L1440 21V44H0Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

interface CollageSwatchProps {
  color?: "mint" | "marigold" | "periwinkle";
  className?: string;
  pattern?: "dots" | "grid" | "none";
}

const swatchColors = {
  mint: "bg-[#9bd8a9]",
  marigold: "bg-[#fde99b]",
  periwinkle: "bg-[#b8caf5]",
} as const;

/**
 * Soft pastel collage sheet layered behind cards or sections.
 */
export function CollageSwatch({
  color = "mint",
  className = "",
  pattern = "dots",
}: CollageSwatchProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none rounded-[24px] ${swatchColors[color]} ${
        pattern === "dots" ? "bg-paper-dots" : pattern === "grid" ? "bg-paper-grid" : ""
      } ${className}`}
    />
  );
}

/**
 * Tactile masking-tape decorative strip for scrapbook card corners.
 */
export function PaperTape({
  color = "marigold",
  className = "",
}: {
  color?: "marigold" | "mint" | "periwinkle";
  className?: string;
}) {
  const bg =
    color === "mint"
      ? "bg-[#9bd8a9]/75"
      : color === "periwinkle"
      ? "bg-[#b8caf5]/75"
      : "bg-[#fde99b]/80";

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none inline-block h-5 w-20 rounded-[4px] ${bg} backdrop-blur-[1px] shadow-[0_2px_6px_rgba(3,3,2,0.06)] ${className}`}
    />
  );
}
