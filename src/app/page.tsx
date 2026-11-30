import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  FileCheck2,
  Settings,
  MapPin,
  Compass,
  Globe2,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
} from "lucide-react";
import {
  HERO_ASSURANCE_CARDS,
  CORE_PILLARS,
  SERVICE_DISCIPLINES,
  BRAND,
} from "@/data/navsafe";
import { HeroCarousel } from "@/components/HeroCarousel";
import { NavSafeLogo } from "@/components/NavSafeLogo";
import { QuickVerifyBar } from "@/components/QuickVerifyBar";

const ASSURANCE_ICONS: Record<string, React.ReactNode> = {
  statutory: <ShieldCheck className="h-6 w-6 text-[#0D4D56]" />,
  convention: <FileCheck2 className="h-6 w-6 text-[#0D4D56]" />,
  component: <Settings className="h-6 w-6 text-[#0D4D56]" />,
  coverage: <MapPin className="h-6 w-6 text-[#B88628]" />,
};

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  safety: <ShieldCheck className="h-6 w-6 text-[#0D4D56]" />,
  leadership: <Compass className="h-6 w-6 text-[#0D4D56]" />,
  network: <Globe2 className="h-6 w-6 text-[#0D4D56]" />,
};

export default function HomePage() {
  return (
    <div className="flex flex-col bg-[#F8F9FA]">
      {/* 1. Diagonal Maritime Hero Carousel */}
      <HeroCarousel />

      {/* 2. Floating White 4-Pillar Assurance Strip */}
      <section aria-label="Core assurance pillars" className="relative z-20 -mt-10 pb-8">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-[#DFE4E8] overflow-hidden rounded-xl border border-[#DFE4E8] bg-white shadow-lg shadow-[#032233]/8 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {HERO_ASSURANCE_CARDS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group flex items-start gap-4 p-6 transition-colors hover:bg-[#F8F9FA]"
              >
                <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-[#DFE4E8] bg-[#F8F9FA] group-hover:border-[#B88628]/60">
                  {ASSURANCE_ICONS[item.id]}
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#101D30] group-hover:text-[#0D4D56]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#526174]">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Society Mandate & Core Pillars */}
      <section className="border-b border-[#DFE4E8] bg-[#F8F9FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex justify-center">
              <NavSafeLogo variant="dark" compact />
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#101D30] sm:text-4xl">
              Your Reliable Partner in the Maritime World
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#B88628]" />
            <p className="mt-5 text-base leading-relaxed text-[#526174] sm:text-lg">
              Independent ship classification, statutory survey verification,
              and component certification delivered from our registered office at{" "}
              {BRAND.hqAddress} across global and coastal ports.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CORE_PILLARS.map((pillar) => (
              <Link
                key={pillar.id}
                href={pillar.href}
                className="group flex flex-col justify-between rounded-xl border border-[#DFE4E8] bg-white p-7 transition-all hover:border-[#0D4D56] hover:shadow-md"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#DFE4E8] bg-[#F8F9FA] group-hover:bg-[#0D4D56]/10">
                    {PILLAR_ICONS[pillar.id]}
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-[#101D30] group-hover:text-[#0D4D56]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#526174]">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D4D56]">
                  <span>Learn more</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B88628]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About NavSafe Split Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] overflow-hidden rounded-xl border border-[#DFE4E8] bg-[#062B40]">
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
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#B88628]" />
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0D4D56]">
                  About {BRAND.name}
                </p>
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#101D30] sm:text-4xl">
                Independent Technical Rules Backed by Field Rigor
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#526174]">
                Operating from {BRAND.hqAddress}, NavSafe Classification &amp;
                Survey enforces clear technical rules for vessel design,
                structural strength, propulsion machinery, and statutory safety
                conventions.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#526174]">
                Free from commercial conflicts of interest, our surveyors serve
                shipowners, yards, and port authorities with objective reporting
                and timely port attendance.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Rule-based structural & stability review",
                  "HSSC harmonized statutory surveys",
                  "Dedicated dry-dock & port coverage",
                  "QR-verified certificate registry",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm font-medium text-[#101D30]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D4D56]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-[6px] bg-[#0D4D56] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#083B43]"
                >
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4 text-[#F2C46D]" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-[6px] border border-[#DFE4E8] bg-[#F8F9FA] px-6 py-3 text-sm font-semibold text-[#101D30] transition-colors hover:border-[#0D4D56] hover:text-[#0D4D56]"
                >
                  <span>View Services</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Services Overview */}
      <section className="border-y border-[#DFE4E8] bg-[#F8F9FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0D4D56]">
                Technical Disciplines
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#101D30]">
                Classification, Statutory &amp; Technical Assurance
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D4D56] hover:text-[#101D30]"
            >
              <span>All Services</span>
              <ArrowUpRight className="h-4 w-4 text-[#B88628]" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SERVICE_DISCIPLINES.map((service) => (
              <Link
                key={service.slug}
                href={service.slug}
                className="group flex flex-col justify-between rounded-xl border border-[#DFE4E8] bg-white p-7 transition-all hover:border-[#0D4D56] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#101D30] group-hover:text-[#0D4D56]">
                      {service.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 text-[#526174] group-hover:text-[#B88628]" />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#526174]">
                    {service.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[6px] border border-[#DFE4E8] bg-[#F8F9FA] px-2.5 py-1 text-xs font-medium text-[#101D30]"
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

      {/* 6. Quick Certificate Verification */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <QuickVerifyBar />
        </div>
      </section>

      {/* 7. Survey Coordination Strip */}
      <section className="border-t border-[#DFE4E8] bg-[#F8F9FA] py-12 sm:py-14">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="text-xl font-bold text-[#101D30] sm:text-2xl">
              Need Immediate Surveyor Attendance?
            </h2>
            <p className="mt-1 text-sm text-[#526174]">
              Coordinate surveys with our registered office ({BRAND.hqAddress})
              or regional coastal stations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-2 rounded-[6px] border border-[#DFE4E8] bg-white px-5 py-3 text-sm font-semibold text-[#101D30] transition-colors hover:border-[#0D4D56]"
            >
              <Mail className="h-4 w-4 text-[#0D4D56]" />
              <span>Email: {BRAND.email}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-[6px] bg-[#0D4D56] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#083B43]"
            >
              <span>Request Survey</span>
              <ArrowRight className="h-4 w-4 text-[#F2C46D]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
