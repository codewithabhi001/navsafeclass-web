"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail, ShieldCheck } from "lucide-react";
import { BRAND } from "@/data/navsafe";
import { NavSafeLogo } from "./NavSafeLogo";

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t-2 border-[#0e7c6b] bg-[#071222] text-slate-300 print:hidden">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Society Identity */}
          <div className="lg:col-span-5">
            <NavSafeLogo variant="light" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              An independent maritime classification and survey society dedicated
              to vessel safety, structural integrity, and statutory compliance
              across Indian and ocean-going fleets.
            </p>

            <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs text-slate-200">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2.5 font-mono hover:text-[#7be0cd]"
              >
                <Mail className="h-4 w-4 text-[#149e88]" />
                <span>Email: {BRAND.email}</span>
              </a>
            </div>
          </div>

          {/* Technical Disciplines */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#e2c26b]">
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
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#e2c26b]">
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
                  className="inline-flex items-center gap-1.5 font-medium text-[#7be0cd] transition-colors hover:text-white"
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
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#e2c26b]">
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

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {BRAND.copyrightYear} {BRAND.name}. India.
          </p>
          <div className="flex items-center gap-5">
            <span>An Independent Classification Society</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#149e88]/50 bg-[#0e7c6b] text-white transition-colors hover:bg-[#149e88]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
