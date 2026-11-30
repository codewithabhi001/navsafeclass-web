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
    <div className="rounded-xl border border-[#1e497a] bg-[#0f2744] p-6 text-white sm:p-8 lg:p-10">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#93c5fd]">
            <ShieldCheck className="h-4 w-4 text-[#2563a6]" />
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
                className="w-full rounded-md border border-white/20 bg-[#16365d] py-3 pl-10 pr-4 font-mono text-sm text-white placeholder:text-slate-400 focus:border-[#2563a6] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1b4d89] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2563a6]"
            >
              <span>Verify Record</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
          {error && (
            <p className="mt-2 text-xs font-medium text-amber-300">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}
