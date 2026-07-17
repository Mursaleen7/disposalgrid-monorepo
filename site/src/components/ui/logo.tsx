import React, { useId } from "react";

interface LogoProps {
  variant?: "dark" | "light";
  showWordmark?: boolean;
  className?: string;
}

export function Logo({ variant = "dark", showWordmark = true, className = "" }: LogoProps) {
  // 4. Soften the Black: Swapped pure black for a modern slate/charcoal (#121826)
  const textColorClass = variant === "dark" ? "text-[#121826]" : "text-white";
  const uid = useId();
  const mint = "#16B3A6";

  return (
    <div className={`flex items-center gap-3 ${className} ${textColorClass}`}>
      {/* ─── Logomark: Split-Grid Pin ─── */}
      {/* 3. Balance Proportions: Scaled down from 28 to 24 to better balance the typography weight */}
      <svg
        width="24"
        height="24"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="DisposalGrid logomark"
        className="shrink-0"
      >
        <defs>
          <clipPath id={`dg-${uid}`}>
            <path d="M16 2C10.477 2 6 6.477 6 12C6 19 16 30 16 30C16 30 26 19 26 12C26 6.477 21.523 2 16 2Z" />
          </clipPath>
        </defs>

        {/*
          1. Center and Align the "Grid": Perfectly mathematically centered at x=16, y=12 (center of the pin's top circle).
          2. Thicken the Negative Space: Increased gap to 4 full SVG units for maximum punchiness at favicon sizes.
        */}
        <g clipPath={`url(#dg-${uid})`}>
          {/* Top-left */}
          <rect x="0" y="0" width="14" height="10" fill="currentColor" />
          {/* Top-right — mint accent */}
          <rect x="18" y="0" width="14" height="10" fill={mint} />
          {/* Bottom-left */}
          <rect x="0" y="14" width="14" height="18" fill="currentColor" />
          {/* Bottom-right */}
          <rect x="18" y="14" width="14" height="18" fill="currentColor" />
        </g>
      </svg>

      {/* ─── Wordmark ─── */}
      {showWordmark && (
        <span className="text-h4 tracking-[-0.3px] select-none">
          <span className="font-normal">Disposal</span>
          <span className="font-bold">Grid</span>
        </span>
      )}
    </div>
  );
}
