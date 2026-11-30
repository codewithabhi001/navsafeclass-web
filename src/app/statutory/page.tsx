import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { STATUTORY_CONVENTIONS } from "@/data/navsafe";

export const metadata: Metadata = {
  title: "Statutory Certification",
  description:
    "Statutory certification, plan appraisal, and HSSC convention audits (SOLAS, MARPOL, Load Line, Tonnage, ISM, ISPS, MLC 2006, BWM).",
};

const PLAN_APPRAISALS = [
  "Intact and Damage Stability Information Booklets",
  "Structural Fire Protection & Safety Equipment Control Plans",
  "Shipboard Oil Pollution Emergency Plans (SOPEP / SMPEP)",
  "Ship Energy Efficiency Management Plans (SEEMP & EEXI/CII)",
  "Ballast Water Management Plans (BWMP) & Cargo Securing Manuals",
  "Ship Security Plans (SSP) & ISM Safety Management Documentation",
];

export default function StatutoryPage() {
  return (
    <div>
      <PageHero
        title="Statutory Certification"
        subtitle="Statutory plan reviews, onboard verification surveys, management audits, and international maritime convention certification."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Statutory" },
        ]}
        image="/images/hero-vessel-ocean.jpg"
        imageAlt="Ocean vessel operating under international maritime statutory certification"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold tracking-tight text-[#101D30] sm:text-4xl">
                Harmonized Statutory Surveys &amp; Audits
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#526174]">
                Statutory certification verifies that vessels comply with
                binding international conventions adopted by the International
                Maritime Organization (IMO) and the International Labour
                Organization (ILO), alongside applicable Flag Administration
                regulations.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#526174]">
                NavSafe conducts statutory surveys under the Harmonized System
                of Survey and Certification (HSSC), aligning Class and Statutory
                anniversary cycles to minimize port-stay delays while maintaining
                complete compliance.
              </p>
            </div>

            <div className="rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] p-6 lg:col-span-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#101D30]">
                Statutory Plan Appraisals
              </h3>
              <ul className="mt-4 space-y-2.5">
                {PLAN_APPRAISALS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#526174]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D4D56]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#DFE4E8] bg-[#F8F9FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-[#101D30]">
            Statutory Instruments Covered
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STATUTORY_CONVENTIONS.map((conv) => (
              <div
                key={conv.code}
                className="rounded-2xl border border-[#DFE4E8] bg-white p-6"
              >
                <span className="inline-block rounded bg-[#101D30] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#F2C46D]">
                  {conv.code}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#101D30]">
                  {conv.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#526174]">
                  {conv.scope}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#DFE4E8] bg-white p-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h3 className="text-xl font-bold text-[#101D30] sm:text-2xl">
                Verify Certificate Validity or Schedule an Audit
              </h3>
              <p className="mt-1 text-sm text-[#526174]">
                Check issued certificates in our public verification portal or
                coordinate an ISM, ISPS, or MLC inspection with our London HQ.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/verification"
                className="inline-flex items-center gap-2 rounded-md border border-[#DFE4E8] bg-[#F8F9FA] px-5 py-3 text-sm font-semibold text-[#101D30] hover:border-[#101D30]"
              >
                <span>Open Verification</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#0D4D56] px-6 py-3 text-sm font-semibold text-white hover:bg-[#083B43]"
              >
                <span>Request Audit</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
