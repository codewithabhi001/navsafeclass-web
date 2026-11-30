"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight, Anchor } from "lucide-react";
import { HERO_SLIDES } from "@/data/navsafe";

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Featured Classification & Survey Highlights"
      className="relative overflow-hidden bg-[#062B40] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Vessel Background + Feathered Diagonal Ocean Navy Blend */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === activeIndex
                ? "opacity-100"
                : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              preload={idx === 0}
              className="object-cover object-center lg:object-[78%_center]"
              sizes="100vw"
            />
          </div>
        ))}

        {/* Soft diagonal Navy-to-Ocean gradient on desktop, clean overlay on mobile */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#062B40]/95 via-[#062B40]/85 to-[#062B40]/35 lg:hidden"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(108deg, #062B40 0%, #062B40 39%, rgba(6, 43, 64, 0.92) 50%, rgba(6, 43, 64, 0.38) 64%, rgba(6, 43, 64, 0.08) 82%, transparent 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Compact Above-the-Fold Hero Content */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 pb-20 pt-9 sm:px-6 md:pb-24 md:pt-12 lg:px-8 lg:pb-24 lg:pt-12">
        <div className="max-w-xl lg:max-w-[580px]">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[2px] w-7 rounded-full bg-[#F2C46D]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-200">
              {current.eyebrow}
            </p>
          </div>

          <h1 className="text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[46px]">
            {current.title}
          </h1>

          <p className="mt-3.5 max-w-lg text-[15px] leading-relaxed text-slate-200 sm:text-base">
            {current.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={current.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-[6px] bg-[#F2C46D] px-5 py-3 text-sm font-bold text-[#101D30] shadow-sm transition-colors hover:bg-[#E4AF4D]"
            >
              <span>{current.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={current.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-[6px] border border-white/35 bg-[#032233]/75 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#F2C46D] hover:bg-[#032233]"
            >
              <Anchor className="h-4 w-4 text-[#F2C46D]" />
              <span>{current.secondaryCta.label}</span>
            </Link>
          </div>

          {/* Inline Compact Slide Controls */}
          <div className="mt-5 flex items-center gap-4">
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Hero slide indicators"
            >
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-7 bg-[#F2C46D]"
                      : "w-2 bg-white/35 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-white/25 bg-[#032233]/65 text-white transition-colors hover:border-[#F2C46D]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-white/25 bg-[#032233]/65 text-white transition-colors hover:border-[#F2C46D]"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sweeping Curved Teal, Gold & Off-White Maritime Contour */}
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-12 w-full sm:h-16"
      >
        {/* Teal curved side wings */}
        <path
          d="M0,12 Q340,76 720,68 T1440,18 L1440,84 L0,84 Z"
          fill="#0D4D56"
          fillOpacity="0.92"
        />
        {/* Golden Brass curved highlight ribbon */}
        <path
          d="M0,44 Q380,82 720,74 T1440,36"
          fill="none"
          stroke="#F2C46D"
          strokeWidth="2.4"
          strokeOpacity="0.9"
        />
        {/* Off-white page surface base curve */}
        <path
          d="M0,48 Q380,84 720,76 T1440,40 L1440,84 L0,84 Z"
          fill="#F8F9FA"
        />
      </svg>
    </section>
  );
}
