import React from "react";

interface NavSafeLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export function NavSafeLogo({
  variant = "dark",
  compact = false,
  className = "",
}: NavSafeLogoProps) {
  const isLight = variant === "light";
  const primaryFill = isLight ? "#FFFFFF" : "#101D30";
  const innerStroke = isLight ? "#F2C46D" : "#0D4D56";
  const accentGold = isLight ? "#F2C46D" : "#B88628";
  const subText = isLight ? "text-slate-300" : "text-[#526174]";
  const titleText = isLight ? "text-white" : "text-[#101D30]";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={compact ? 36 : 42}
        height={compact ? 36 : 42}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <polygon
          points="24,3 42,13.5 42,34.5 24,45 6,34.5 6,13.5"
          stroke={primaryFill}
          strokeWidth="2.2"
          fill={isLight ? "rgba(255,255,255,0.06)" : "rgba(6,43,64,0.04)"}
        />
        <polygon
          points="24,8 37.5,15.8 37.5,32.2 24,40 10.5,32.2 10.5,15.8"
          stroke={innerStroke}
          strokeWidth="1.2"
          strokeDasharray="2 2"
        />
        <path
          d="M24 12V34M16 20H32M15.5 29C17.2 33 20.4 35 24 35C27.6 35 30.8 33 32.5 29"
          stroke={primaryFill}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="12" r="2.3" fill={accentGold} />
        <path
          d="M11 33.5C15 31.8 19.5 31.8 24 33.5C28.5 35.2 33 35.2 37 33.5"
          stroke={accentGold}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-bold tracking-[0.14em] uppercase ${
            compact ? "text-sm" : "text-base"
          } ${titleText}`}
        >
          NAVSAFE
        </span>
        <span
          className={`mt-1 text-[10px] font-medium tracking-[0.18em] uppercase ${subText}`}
        >
          Classification &amp; Survey
        </span>
      </span>
    </span>
  );
}
