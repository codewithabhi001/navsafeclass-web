import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  FileCheck2,
  Settings,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
} from "lucide-react";
import {
  HERO_ASSURANCE_CARDS,
  SERVICE_DISCIPLINES,
  BRAND,
} from "@/data/navsafe";
import { HeroCarousel } from "@/components/HeroCarousel";
import { QuickVerifyBar } from "@/components/QuickVerifyBar";

const ASSURANCE_ICONS: Record<string, React.ReactNode> = {
  statutory: <ShieldCheck className="h-6 w-6 text-[#0D4D56]" />,
  convention: <FileCheck2 className="h-6 w-6 text-[#0D4D56]" />,
  component: <Settings className="h-6 w-6 text-[#0D4D56]" />,
  coverage: <MapPin className="h-6 w-6 text-[#B88628]" />,
};

export default function HomePage() {
  return (
    <div className="flex flex-col bg-[#F8F9FA]">
      {/* 1. Compact Diagonal + Curved Maritime Hero */}
      <HeroCarousel />

      {/* 2. Floating Curved White 4-Pillar Strip (Visible Above the Fold) */}
      <section aria-label="Core assurance pillars" className="relative z-20 -mt-9 pb-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-[#DFE4E8] overflow-hidden rounded-2xl border border-[#DFE4E8] bg-white shadow-[0_14px_38px_-10px_rgba(3,34,51,0.14)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {HERO_ASSURANCE_CARDS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group flex items-start gap-4 p-5 transition-colors hover:bg-[#F8F9FA] sm:p-6"
              >
                <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] transition-colors group-hover:border-[#B88628]/70 group-hover:bg-white">
                  {ASSURANCE_ICONS[item.id]}
                </span>
                <div>
                  <h2 className="text-[15px] font-bold text-[#101D30] group-hover:text-[#0D4D56]">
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

      {/* 3. About NavSafe Split Showcase */}
      <section className="bg-[#F8F9FA] pb-16 pt-6 sm:pb-20 sm:pt-8">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-2xl border border-[#DFE4E8] bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#DFE4E8] bg-[#062B40]">
                <Image
                  src="/images/hero-drydock-hull.jpg"
                  alt="NavSafe marine surveyors conducting dry-dock hull inspection"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#032233]/90 via-[#032233]/40 to-transparent p-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#F2C46D]/40 bg-[#062B40]/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#F2C46D]">
                    {BRAND.hqAddress}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 rounded-full bg-[#B88628]" />
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0D4D56]">
                  Independent Technical Authority
                </p>
              </div>
              <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#101D30] sm:text-3xl lg:text-[34px]">
                Technical Rigor Backed by Maritime Field Experience
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#526174] sm:text-base">
                Operating from our registered headquarters at{" "}
                <strong className="font-semibold text-[#101D30]">
                  {BRAND.hqAddress}
                </strong>
                , NavSafe Classification &amp; Survey enforces clear structural,
                machinery, and statutory safety standards free from commercial
                conflict of interest.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "FSA, FMEA & HAZOP class rules",
                  "HSSC harmonized statutory surveys",
                  "Dry-dock & port attendance desks",
                  "Instant QR certificate verification",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] px-3.5 py-2.5 text-xs font-semibold text-[#101D30] sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D4D56]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-[6px] bg-[#0D4D56] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#083B43]"
                >
                  <span>About NavSafe</span>
                  <ArrowRight className="h-4 w-4 text-[#F2C46D]" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-[6px] border border-[#DFE4E8] bg-[#F8F9FA] px-6 py-3 text-sm font-semibold text-[#101D30] transition-colors hover:border-[#0D4D56] hover:text-[#0D4D56]"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Technical Disciplines Grid */}
      <section className="border-y border-[#DFE4E8] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 rounded-full bg-[#B88628]" />
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0D4D56]">
                  Technical Disciplines
                </p>
              </div>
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
            {SERVICE_DISCIPLINES.map((service, idx) => (
              <Link
                key={service.slug}
                href={service.slug}
                className="group flex flex-col justify-between rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] p-7 transition-all hover:-translate-y-0.5 hover:border-[#0D4D56] hover:bg-white hover:shadow-[0_12px_30px_-10px_rgba(6,43,64,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#062B40] font-mono text-xs font-bold text-[#F2C46D]">
                        0{idx + 1}
                      </span>
                      <h3 className="text-xl font-bold text-[#101D30] group-hover:text-[#0D4D56]">
                        {service.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[#526174] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B88628]" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#526174]">
                    {service.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#DFE4E8] bg-white px-3 py-1 text-xs font-medium text-[#101D30]"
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
      <section className="bg-[#F8F9FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <QuickVerifyBar />
        </div>
      </section>

      {/* 6. Survey Coordination Callout */}
      <section className="border-t border-[#DFE4E8] bg-[#F8F9FA] pb-14 pt-2 sm:pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#DFE4E8] bg-white p-6 shadow-xs sm:p-8 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-bold text-[#101D30] sm:text-2xl">
                Need Surveyor Attendance or Plan Approval?
              </h2>
              <p className="mt-1 text-sm text-[#526174]">
                Coordinate directly with our London Global Headquarters ({BRAND.hqAddress})
                for survey attendance and technical approvals.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2 rounded-[6px] border border-[#DFE4E8] bg-[#F8F9FA] px-5 py-3 text-sm font-semibold text-[#101D30] transition-colors hover:border-[#0D4D56] hover:bg-white"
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
        </div>
      </section>
    </div>
  );
}
