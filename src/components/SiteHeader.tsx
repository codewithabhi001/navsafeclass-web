"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { BRAND, LEGAL_NAV, PRIMARY_NAV } from "@/data/navsafe";
import { NavSafeLogo } from "./NavSafeLogo";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileState, setMobileState] = useState<{ open: boolean; path: string }>({
    open: false,
    path: pathname,
  });
  const [servicesState, setServicesState] = useState<{ open: boolean; path: string }>({
    open: false,
    path: pathname,
  });
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const mobileOpen = mobileState.open && mobileState.path === pathname;
  const servicesOpen = servicesState.open && servicesState.path === pathname;

  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobileState((prev) => {
      const current = prev.open && prev.path === pathname;
      const value = typeof next === "function" ? next(current) : next;
      return { open: value, path: pathname };
    });
  };

  const setServicesOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setServicesState((prev) => {
      const current = prev.open && prev.path === pathname;
      const value = typeof next === "function" ? next(current) : next;
      return { open: value, path: pathname };
    });
  };

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesState((prev) => (prev.open ? { ...prev, open: false } : prev));
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesState((prev) => (prev.open ? { ...prev, open: false } : prev));
        setMobileState((prev) => (prev.open ? { ...prev, open: false } : prev));
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isServiceRoute = [
    "/services",
    "/classification",
    "/statutory",
    "/certification-of-components",
    "/training",
  ].includes(pathname);

  return (
    <header className="sticky top-0 z-50 w-full print:hidden">
      {/* Top Indian Maritime Office Utility Bar */}
      <div className="border-b border-white/10 bg-[#071222] text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="hidden items-center gap-1.5 text-[11px] text-slate-300 sm:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-[#c59b38]" />
              <span>{BRAND.shortLocation}</span>
            </span>
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide transition-colors hover:text-[#e2c26b]"
            >
              <Mail className="h-3.5 w-3.5 text-[#149e88]" />
              <span>Email: {BRAND.email}</span>
            </a>
          </div>

          <nav aria-label="Legal navigation" className="flex items-center gap-4">
            {LEGAL_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[11px] tracking-wide transition-colors hover:text-white ${
                  pathname === item.href ? "font-semibold text-[#e2c26b]" : "text-slate-300"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="border-b border-[#dce3ee] bg-white/95 shadow-xs backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="NavSafe Classification & Survey Home">
            <NavSafeLogo variant="dark" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {PRIMARY_NAV.map((item) => {
              if (item.children) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-semibold transition-colors ${
                        isServiceRoute
                          ? "bg-[#edf1f7] text-[#0e7c6b]"
                          : "text-[#091526] hover:bg-[#f6f8fb] hover:text-[#0e7c6b]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180 text-[#0e7c6b]" : ""
                        }`}
                      />
                    </button>

                    {servicesOpen && (
                      <div className="absolute left-0 top-full w-[340px] pt-2">
                        <div className="overflow-hidden rounded-xl border border-[#dce3ee] bg-white p-2 shadow-xl shadow-[#091526]/10">
                          <div className="grid gap-1">
                            {item.children.map((sub) => {
                              const active = pathname === sub.href;
                              return (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  onClick={() => setServicesOpen(false)}
                                  className={`group flex items-start justify-between gap-3 rounded-lg p-3 transition-colors ${
                                    active
                                      ? "bg-[#091526] text-white"
                                      : "hover:bg-[#f6f8fb]"
                                  }`}
                                >
                                  <div>
                                    <div
                                      className={`text-sm font-semibold ${
                                        active
                                          ? "text-white"
                                          : "text-[#091526] group-hover:text-[#0e7c6b]"
                                      }`}
                                    >
                                      {sub.label}
                                    </div>
                                    <p
                                      className={`mt-0.5 text-xs leading-snug ${
                                        active ? "text-slate-300" : "text-[#667790]"
                                      }`}
                                    >
                                      {sub.description}
                                    </p>
                                  </div>
                                  <ArrowUpRight
                                    className={`mt-0.5 h-4 w-4 shrink-0 opacity-60 ${
                                      active ? "text-[#e2c26b]" : "text-[#0e7c6b]"
                                    }`}
                                  />
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#edf1f7] text-[#0e7c6b]"
                      : "text-[#091526] hover:bg-[#f6f8fb] hover:text-[#0e7c6b]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-md bg-[#091526] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e7c6b] sm:inline-flex"
            >
              <span>Request Survey</span>
              <ArrowUpRight className="h-4 w-4 text-[#e2c26b]" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close main menu" : "Open main menu"}
              className="inline-flex items-center justify-center rounded-md border border-[#dce3ee] bg-white p-2 text-[#091526] transition-colors hover:bg-[#f6f8fb] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#dce3ee] bg-white px-4 pb-6 pt-4 lg:hidden">
            <nav aria-label="Mobile navigation" className="grid gap-1">
              {PRIMARY_NAV.map((item) => {
                if (item.children) {
                  return (
                    <div
                      key={item.href}
                      className="rounded-lg border border-[#dce3ee] bg-[#f6f8fb] p-2"
                    >
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((p) => !p)}
                        className="flex w-full items-center justify-between px-2 py-2 text-left text-sm font-bold text-[#091526]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {mobileServicesOpen && (
                        <div className="mt-1 grid gap-1 border-t border-[#dce3ee] pt-2">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setMobileOpen(false)}
                              className={`rounded-md px-3 py-2 text-sm ${
                                pathname === sub.href
                                  ? "bg-[#091526] font-semibold text-white"
                                  : "text-[#3c4d66] hover:bg-white"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-md px-3 py-2.5 text-sm font-semibold ${
                      pathname === item.href
                        ? "bg-[#091526] text-white"
                        : "text-[#091526] hover:bg-[#f6f8fb]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#dce3ee] pt-3">
                {LEGAL_NAV.map((legal) => (
                  <Link
                    key={legal.href}
                    href={legal.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md bg-[#f6f8fb] px-3 py-2 text-center text-xs font-medium text-[#3c4d66]"
                  >
                    {legal.label}
                  </Link>
                ))}
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-md bg-[#0e7c6b] px-4 py-3 text-sm font-semibold text-white"
              >
                <span>Request Survey Attendance</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
