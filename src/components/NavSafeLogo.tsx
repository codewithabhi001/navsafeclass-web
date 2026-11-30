/* eslint-disable @next/next/no-img-element */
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
  const src = isLight
    ? "/images/navsafe-logo-light.png"
    : "/images/navsafe-logo.png";

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src={src}
        alt="NavSafe Classification & Survey"
        width={829}
        height={251}
        decoding="async"
        className={`w-auto object-contain ${
          compact ? "h-10 sm:h-11" : "h-12 sm:h-14"
        }`}
      />
    </span>
  );
}
