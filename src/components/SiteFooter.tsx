"use client";

import React from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { ArrowUp, Mail, MapPin, ShieldCheck } from "lucide-react";
import { BRAND } from "@/data/navsafe";
import { NavSafeLogo } from "./NavSafeLogo";

export function SiteFooter() {
  const lenis = useLenis();
  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#062B40] text-slate-300 print:hidden">
      {/* Subtle Curved Transition Lip */}
      <svg
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none block h-6 w-full bg-[#F8F9FA] sm:h-8"
      >
        <path d="M0,30 Q720,0 1440,30 L1440,36 L0,36 Z" fill="#062B40" />
        <path
          d="M0,30 Q720,0 1440,30"
          fill="none"
          stroke="#B88628"
          strokeWidth="2.2"
        />
      </svg>

      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Society Identity & UK HQ */}
          <div className="lg:col-span-5">
            <NavSafeLogo variant="light" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              An independent maritime classification and survey society dedicated
              to vessel safety, structural integrity, and statutory compliance
              across UK and international ocean-going fleets.
            </p>

            <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs text-slate-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C46D]" />
                <span>{BRAND.hqAddress}</span>
              </div>
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2.5 font-mono transition-colors hover:text-[#F2C46D]"
              >
                <Mail className="h-4 w-4 text-[#F2C46D]" />
                <span>Email: {BRAND.email}</span>
              </a>
            </div>
          </div>

          {/* Technical Disciplines */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C46D]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/services" className="transition-colors hover:text-white">
                  Services Overview
                </Link>
              </li>
              <li>
                <Link href="/classification" className="transition-colors hover:text-white">
                  Ship Classification
                </Link>
              </li>
              <li>
                <Link href="/statutory" className="transition-colors hover:text-white">
                  Statutory Certification
                </Link>
              </li>
              <li>
                <Link
                  href="/certification-of-components"
                  className="transition-colors hover:text-white"
                >
                  Certification of Components
                </Link>
              </li>
              <li>
                <Link href="/training" className="transition-colors hover:text-white">
                  Maritime Training
                </Link>
              </li>
            </ul>
          </div>

          {/* Society & Registry */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C46D]">
              Organization
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/verification"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F2C46D] transition-colors hover:text-white"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Verification</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C46D]">
              Governance
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-conditions" className="transition-colors hover:text-white">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {BRAND.copyrightYear} {BRAND.name}. {BRAND.hqAddress}.
          </p>
          <div className="flex items-center gap-5">
            <span>An Independent Classification Society</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#B88628]/60 bg-[#0D4D56] text-white transition-colors hover:bg-[#083B43]"
            >
              <ArrowUp className="h-4 w-4 text-[#F2C46D]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
