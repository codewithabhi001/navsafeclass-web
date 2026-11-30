import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Compass,
  Globe2,
  ArrowUpRight,
  CheckCircle2,
  Mail,
} from "lucide-react";
import { CORE_PILLARS, SERVICE_DISCIPLINES, BRAND } from "@/data/navsafe";
import { HeroCarousel } from "@/components/HeroCarousel";
import { NavSafeLogo } from "@/components/NavSafeLogo";
import { QuickVerifyBar } from "@/components/QuickVerifyBar";

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  safety: <ShieldCheck className="h-6 w-6 text-[#0e7c6b]" />,
  leadership: <Compass className="h-6 w-6 text-[#0e7c6b]" />,
  network: <Globe2 className="h-6 w-6 text-[#0e7c6b]" />,
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. Hero Carousel */}
      <HeroCarousel />

      {/* 2. Society Mandate & Core Pillars */}
      <section className="border-b border-[#dce3ee] bg-[#f6f8fb] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex justify-center">
              <NavSafeLogo variant="dark" compact />
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#091526] sm:text-4xl">
              Your Reliable Partner in the Maritime World
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#0e7c6b]" />
            <p className="mt-5 text-base leading-relaxed text-[#3c4d66] sm:text-lg">
              Independent ship classification, statutory survey verification,
              and component certification across major Indian and international
              maritime ports.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CORE_PILLARS.map((pillar) => (
              <Link
                key={pillar.id}
                href={pillar.href}
                className="group flex flex-col justify-between rounded-xl border border-[#dce3ee] bg-white p-7 transition-all hover:border-[#0e7c6b] hover:shadow-md"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#dce3ee] bg-[#f6f8fb] group-hover:bg-[#0e7c6b]/10">
                    {PILLAR_ICONS[pillar.id]}
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-[#091526] group-hover:text-[#0e7c6b]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3c4d66]">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0e7c6b]">
                  <span>Learn more</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About NavSafe Split Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-[#dce3ee] bg-[#071222]">
                <Image
                  src="/images/hero-drydock-hull.jpg"
                  alt="NavSafe marine surveyors conducting dry-dock hull inspection"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0e7c6b]">
                About {BRAND.name}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#091526] sm:text-4xl">
                Independent Technical Rules Backed by Field Rigor
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3c4d66]">
                Operating in India, NavSafe Classification &amp; Survey enforces
                clear technical rules for vessel design, structural strength,
                propulsion machinery, and statutory safety conventions.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#3c4d66]">
                Operating free from commercial conflicts of interest, our
                surveyors serve Indian and international shipowners, yards, and
                port authorities with objective reporting and timely port
                attendance.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Rule-based structural & stability review",
                  "HSSC harmonized statutory surveys",
                  "Pan-India dry-dock & port coverage",
                  "QR-verified certificate registry",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm font-medium text-[#091526]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0e7c6b]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0e7c6b] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#149e88]"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-md border border-[#dce3ee] bg-[#f6f8fb] px-6 py-3 text-sm font-semibold text-[#091526] transition-colors hover:border-[#091526]"
                >
                  <span>View Services</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services Overview */}
      <section className="border-y border-[#dce3ee] bg-[#f6f8fb] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0e7c6b]">
                Technical Disciplines
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#091526]">
                Classification, Statutory &amp; Technical Assurance
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e7c6b] hover:text-[#091526]"
            >
              <span>All Services</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SERVICE_DISCIPLINES.map((service) => (
              <Link
                key={service.slug}
                href={service.slug}
                className="group flex flex-col justify-between rounded-xl border border-[#dce3ee] bg-white p-7 transition-all hover:border-[#0e7c6b] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#091526] group-hover:text-[#0e7c6b]">
                      {service.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 text-[#667790] group-hover:text-[#0e7c6b]" />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3c4d66]">
                    {service.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#dce3ee] bg-[#f6f8fb] px-2.5 py-1 text-xs font-medium text-[#091526]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Quick Certificate Verification */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <QuickVerifyBar />
        </div>
      </section>

      {/* 6. Indian HQ Survey Desk Strip */}
      <section className="border-t border-[#dce3ee] bg-[#f6f8fb] py-12 sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="text-xl font-bold text-[#091526] sm:text-2xl">
              Need Immediate Surveyor Attendance in India?
            </h2>
            <p className="mt-1 text-sm text-[#3c4d66]">
              Coordinate surveys at Mumbai, Kandla, Chennai, Kochi, or
              Visakhapatnam directly with our National Duty Desk.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-2 rounded-md border border-[#dce3ee] bg-white px-5 py-3 text-sm font-semibold text-[#091526] hover:border-[#091526]"
            >
              <Mail className="h-4 w-4 text-[#0e7c6b]" />
              <span>Email: {BRAND.email}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#0e7c6b] px-6 py-3 text-sm font-semibold text-white hover:bg-[#149e88]"
            >
              <span>Request Survey Desk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
