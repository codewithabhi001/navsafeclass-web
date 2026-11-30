"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ShieldCheck, ArrowRight } from "lucide-react";

export function QuickVerifyBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim();
    if (!cleaned) {
      router.push("/verification");
      return;
    }
    if (cleaned.length < 2) {
      setError("Enter at least 2 characters.");
      return;
    }
    setError(null);
    router.push(`/verification?q=${encodeURIComponent(cleaned)}`);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#0D4D56]/60 bg-[#062B40] p-6 text-white shadow-lg shadow-[#032233]/12 sm:p-8 lg:p-10">
      {/* Subtle Curved Corner Glow Motif */}
      <svg
        viewBox="0 0 400 200"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-96 opacity-35"
      >
        <path
          d="M0,180 Q180,40 400,20 L400,200 Z"
          fill="#0D4D56"
        />
        <path
          d="M20,185 Q190,55 400,32"
          fill="none"
          stroke="#F2C46D"
          strokeWidth="2"
        />
      </svg>

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C46D]">
            <ShieldCheck className="h-4 w-4 text-[#F2C46D]" />
            <span>Certificate Verification</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Verify Vessel Certificate &amp; Validity
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Search by Certificate Number, IMO Number, or Vessel Name to verify
            live NavSafe registration status and validity dates.
          </p>
        </div>

        <div className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                maxLength={80}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter Certificate No., IMO No., or Vessel Name..."
                aria-label="Certificate Number, IMO Number, or Vessel Name"
                className="w-full rounded-[6px] border border-white/20 bg-[#032233] py-3 pl-10 pr-4 font-mono text-sm text-white placeholder:text-slate-400 focus:border-[#F2C46D] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#F2C46D] px-5 py-3 text-sm font-bold text-[#101D30] transition-colors hover:bg-[#E4AF4D]"
            >
              <span>Verify Record</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
          {error && (
            <p className="mt-2 text-xs font-medium text-[#F2C46D]">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}
