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
  ArrowRight,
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
      {/* Compact Maritime Utility Bar (#032233) */}
      <div className="border-b border-white/10 bg-[#032233] text-slate-200">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-200">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F2C46D]" />
              <span>{BRAND.hqAddress}</span>
            </span>
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-slate-200 transition-colors hover:text-[#F2C46D]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#F2C46D]" />
              <span>Email: {BRAND.email}</span>
            </a>
          </div>

          <nav aria-label="Legal navigation" className="hidden items-center gap-3 sm:flex">
            {LEGAL_NAV.map((item, idx) => (
              <React.Fragment key={item.href}>
                {idx > 0 && <span className="text-white/25">|</span>}
                <Link
                  href={item.href}
                  className={`text-[11px] tracking-wide transition-colors hover:text-[#F2C46D] ${
                    pathname === item.href
                      ? "font-semibold text-[#F2C46D]"
                      : "text-slate-300"
                  }`}
                >
                  {item.label}
                </Link>
              </React.Fragment>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="border-b border-[#DFE4E8] bg-white/95 shadow-xs backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="NavSafe Classification & Survey Home">
            <NavSafeLogo variant="dark" compact />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-2 lg:flex"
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
                      className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold transition-colors ${
                        isServiceRoute
                          ? "text-[#0D4D56] after:absolute after:inset-x-3 after:bottom-0 after:h-[2px] after:bg-[#B88628]"
                          : "text-[#101D30] hover:text-[#0D4D56]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180 text-[#0D4D56]" : ""
                        }`}
                      />
                    </button>

                    {servicesOpen && (
                      <div className="absolute left-0 top-full w-[340px] pt-2">
                        <div className="overflow-hidden rounded-2xl border border-[#DFE4E8] bg-white p-2 shadow-xl shadow-[#032233]/12">
                          <div className="grid gap-1">
                            {item.children.map((sub) => {
                              const active = pathname === sub.href;
                              return (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  onClick={() => setServicesOpen(false)}
                                  className={`group flex items-start justify-between gap-3 rounded-2xl p-3 transition-colors ${
                                    active
                                      ? "bg-[#062B40] text-white"
                                      : "hover:bg-[#F8F9FA]"
                                  }`}
                                >
                                  <div>
                                    <div
                                      className={`text-sm font-semibold ${
                                        active
                                          ? "text-white"
                                          : "text-[#101D30] group-hover:text-[#0D4D56]"
                                      }`}
                                    >
                                      {sub.label}
                                    </div>
                                    <p
                                      className={`mt-0.5 text-xs leading-snug ${
                                        active ? "text-slate-300" : "text-[#526174]"
                                      }`}
                                    >
                                      {sub.description}
                                    </p>
                                  </div>
                                  <ArrowUpRight
                                    className={`mt-0.5 h-4 w-4 shrink-0 opacity-75 ${
                                      active ? "text-[#F2C46D]" : "text-[#0D4D56]"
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
                  className={`relative px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-[#0D4D56] after:absolute after:inset-x-3 after:bottom-0 after:h-[2px] after:bg-[#B88628]"
                      : "text-[#101D30] hover:text-[#0D4D56]"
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
              className="hidden items-center gap-2 rounded-[6px] bg-[#0D4D56] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#083B43] sm:inline-flex"
            >
              <span>Request Survey</span>
              <ArrowRight className="h-4 w-4 text-[#F2C46D]" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close main menu" : "Open main menu"}
              className="inline-flex items-center justify-center rounded-[6px] border border-[#DFE4E8] bg-white p-2 text-[#101D30] transition-colors hover:bg-[#F8F9FA] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#DFE4E8] bg-white px-4 pb-6 pt-4 lg:hidden">
            <nav aria-label="Mobile navigation" className="grid gap-1">
              {PRIMARY_NAV.map((item) => {
                if (item.children) {
                  return (
                    <div
                      key={item.href}
                      className="rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] p-2"
                    >
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((p) => !p)}
                        className="flex w-full items-center justify-between px-2 py-2 text-left text-sm font-bold text-[#101D30]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {mobileServicesOpen && (
                        <div className="mt-1 grid gap-1 border-t border-[#DFE4E8] pt-2">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setMobileOpen(false)}
                              className={`rounded-[6px] px-3 py-2 text-sm ${
                                pathname === sub.href
                                  ? "bg-[#062B40] font-semibold text-white"
                                  : "text-[#526174] hover:bg-white"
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
                    className={`rounded-[6px] px-3 py-2.5 text-sm font-semibold ${
                      pathname === item.href
                        ? "bg-[#062B40] text-white"
                        : "text-[#101D30] hover:bg-[#F8F9FA]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#DFE4E8] pt-3">
                {LEGAL_NAV.map((legal) => (
                  <Link
                    key={legal.href}
                    href={legal.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-[6px] bg-[#F8F9FA] px-3 py-2 text-center text-xs font-medium text-[#526174]"
                  >
                    {legal.label}
                  </Link>
                ))}
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-[6px] bg-[#0D4D56] px-4 py-3 text-sm font-semibold text-white hover:bg-[#083B43]"
              >
                <span>Request Survey</span>
                <ArrowRight className="h-4 w-4 text-[#F2C46D]" />
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
