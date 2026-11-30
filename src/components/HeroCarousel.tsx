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
      {/* Full-Bleed Vessel Photography */}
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
              priority={idx === 0}
              className="object-cover object-center lg:object-[75%_center]"
              sizes="100vw"
            />
          </div>
        ))}

        {/* Mobile / Tablet Dark Gradient Readability Layer */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#062B40]/95 via-[#062B40]/85 to-[#062B40]/45 lg:hidden"
          aria-hidden="true"
        />

        {/* Desktop Signature Diagonal Split Panel + Golden Seam */}
        <svg
          viewBox="0 0 1440 640"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        >
          <polygon points="0,0 820,0 640,640 0,640" fill="#062B40" fillOpacity="0.96" />
          <polygon points="820,0 885,0 705,640 640,640" fill="#062B40" fillOpacity="0.48" />
          <line
            x1="820"
            y1="0"
            x2="640"
            y2="640"
            stroke="#F2C46D"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
        </svg>

        {/* Subtle Bottom Transition Vignette */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#032233]/70 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Hero Foreground Container */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 pb-20 pt-14 sm:px-6 md:pb-24 md:pt-20 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="max-w-xl lg:max-w-[590px]">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-7 rounded-full bg-[#F2C46D]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-200">
              {current.eyebrow}
            </p>
          </div>

          <h1 className="text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[50px]">
            {current.title}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-[17px]">
            {current.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={current.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-[6px] bg-[#F2C46D] px-6 py-3.5 text-sm font-bold text-[#101D30] shadow-sm transition-colors hover:bg-[#E4AF4D]"
            >
              <span>{current.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={current.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-[6px] border border-white/35 bg-[#032233]/75 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#F2C46D] hover:bg-[#032233]"
            >
              <Anchor className="h-4 w-4 text-[#F2C46D]" />
              <span>{current.secondaryCta.label}</span>
            </Link>
          </div>
        </div>

        {/* Slide Controls */}
        <div className="mt-12 flex items-center justify-between border-t border-white/15 pt-4 lg:max-w-[590px]">
          <div
            className="flex items-center gap-2"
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
                    ? "w-8 bg-[#F2C46D]"
                    : "w-2.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-white/25 bg-[#032233]/70 text-white transition-colors hover:border-[#F2C46D]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-white/25 bg-[#032233]/70 text-white transition-colors hover:border-[#F2C46D]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
