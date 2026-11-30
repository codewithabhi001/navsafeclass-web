"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowUpRight, ShieldCheck } from "lucide-react";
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
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Featured Classification & Survey Highlights"
      className="relative overflow-hidden bg-[#0f2744] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === activeIndex ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={idx === 0}
              className="object-cover object-center opacity-45"
              sizes="100vw"
            />
          </div>
        ))}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0f2744]/95 via-[#0f2744]/80 to-[#0f2744]/45"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#93c5fd]">
            {current.eyebrow}
          </p>

          <h1 className="text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
            {current.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {current.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={current.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-md bg-[#1b4d89] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563a6]"
            >
              <span>{current.primaryCta.label}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href={current.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#93c5fd] hover:bg-white/10"
            >
              <ShieldCheck className="h-4 w-4 text-[#93c5fd]" />
              <span>{current.secondaryCta.label}</span>
            </Link>
          </div>
        </div>

        {/* Clean Bottom Slide Controls */}
        <div className="mt-14 flex items-center justify-between border-t border-white/15 pt-5">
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
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex
                    ? "w-8 bg-[#93c5fd]"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-white/25 bg-white/5 text-white transition-colors hover:border-[#93c5fd]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-white/25 bg-white/5 text-white transition-colors hover:border-[#93c5fd]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative h-1 w-full bg-[#1b4d89]" aria-hidden="true" />
    </section>
  );
}
