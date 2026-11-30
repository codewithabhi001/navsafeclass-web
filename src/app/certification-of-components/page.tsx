import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { COMPONENT_CERTIFICATION_PILLARS } from "@/data/navsafe";

export const metadata: Metadata = {
  title: "Certification of Components",
  description:
    "NavSafe component, material, welding, pressure equipment (PED/ASME), factory approval, and vendor witness testing certification.",
};

const INSPECTION_SERVICES = [
  "Initial works approval and periodic manufacturer quality surveillance audits",
  "Witnessing of mechanical, chemical, and ultrasonic tests at steel mills and foundries",
  "In-service and pre-delivery testing of pressure vessels, boilers, heat exchangers, and piping",
  "Compliance verification against PED, ASME, IEC marine standards, and NavSafe Class Rules",
  "Approval of welding consumables, WPS/PQR dossiers, and marine welder qualifications",
  "Factory Acceptance Testing (FAT) of propulsion engines, switchboards, cranes, and steering gear",
];

export default function CertificationOfComponentsPage() {
  return (
    <div>
      <PageHero
        title="Certification of Components"
        subtitle="Factory audits, material testing surveillance, pressure code compliance (PED / ASME), and welding approvals for marine machinery and equipment."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Certification" },
        ]}
        image="/images/hero-drydock-hull.jpg"
        imageAlt="Shipyard and marine component inspection by NavSafe surveyors"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#101D30] sm:text-4xl">
              End-to-End Material &amp; Equipment Traceability
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#526174]">
              A vessel&apos;s structural integrity and operational reliability
              depend directly on the certified quality of its hull steel,
              welding consumables, propulsion machinery, and pressure systems.
            </p>
          </div>

          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {INSPECTION_SERVICES.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] p-4 text-sm leading-relaxed text-[#101D30]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D4D56]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[#DFE4E8] bg-[#F8F9FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-[#101D30]">
            Industrial &amp; Marine Component Scopes
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COMPONENT_CERTIFICATION_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col justify-between rounded-2xl border border-[#DFE4E8] bg-white p-6"
              >
                <div>
                  <h3 className="text-xl font-bold text-[#101D30]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#526174]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#F1F4F7] pt-4">
                  {pillar.standards.map((std) => (
                    <span
                      key={std}
                      className="rounded border border-[#DFE4E8] bg-[#F8F9FA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#101D30]"
                    >
                      {std}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#0D4D56] bg-[#062B40] p-8 text-white md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h3 className="text-xl font-bold sm:text-2xl">
                Commission Vendor Surveillance or Works Approval
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Submit manufacturing drawings, WPS packages, or FAT schedules to
                our London HQ inspection coordinators.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#0D4D56] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#083B43]"
            >
              <span>Request Factory Inspection</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
