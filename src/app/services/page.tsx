import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Ship, ShieldCheck, Wrench, GraduationCap } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { NavSafeLogo } from "@/components/NavSafeLogo";
import { SERVICE_DISCIPLINES } from "@/data/navsafe";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore NavSafe Classification & Survey services: Ship Classification, Statutory Certification, Component Certification, and Maritime Training across India.",
};

const DISCIPLINE_ICONS: Record<string, React.ReactNode> = {
  "/classification": <Ship className="h-6 w-6 text-[#0D4D56]" />,
  "/statutory": <ShieldCheck className="h-6 w-6 text-[#0D4D56]" />,
  "/certification-of-components": <Wrench className="h-6 w-6 text-[#0D4D56]" />,
  "/training": <GraduationCap className="h-6 w-6 text-[#0D4D56]" />,
};

const VESSEL_SEGMENTS = [
  {
    type: "Bulk Carriers & Coastal Cargo",
    focus:
      "Close-up hold frame surveys, hatch cover weathertightness, and ultrasonic thickness gauging across Indian coastal and deep-sea trades.",
  },
  {
    type: "Oil, Chemical & Product Tankers",
    focus:
      "Cargo pump room safety, inert gas systems, tank coating evaluations, and MARPOL Annex I/II compliance.",
  },
  {
    type: "Container & General Cargo Ships",
    focus:
      "Torsional hull strength, lashing gear verification, and container stack load appraisals.",
  },
  {
    type: "Offshore Support, AHTS & Harbour Tugs",
    focus:
      "Dynamic positioning FMEA audits, towing winch braking tests, and stability assessments for Indian offshore fields.",
  },
];

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        title="Maritime Classification & Technical Services"
        subtitle="Integrated engineering appraisal, field inspection, statutory certification, component approval, and maritime safety training."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        image="/images/hero-vessel-ocean.jpg"
        imageAlt="Commercial vessel fleet supported by NavSafe marine survey services"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <NavSafeLogo variant="dark" compact />
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#101D30] sm:text-4xl">
                Your Reliable Partner Across Every Vessel Lifecycle
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#526174]">
                NavSafe Classification &amp; Survey delivers comprehensive
                technical assurance across commercial vessels, coastal craft,
                offshore supply ships, and marine industrial hardware. From
                initial plan appraisal and shipyard construction to harmonized
                statutory audits, our surveyors prioritize clarity and vessel
                readiness.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#526174]">
                Coordinated from our registered headquarters (13 London Wall,
                London 5PD, UK) across international and coastal ports, our teams
                maintain consistent, transparent survey documentation throughout
                every trading route.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#DFE4E8]">
                <Image
                  src="/images/hero-drydock-hull.jpg"
                  alt="NavSafe drydock hull and machinery inspection"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {SERVICE_DISCIPLINES.map((item) => (
              <Link
                key={item.slug}
                href={item.slug}
                className="group flex flex-col justify-between rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] p-7 transition-all hover:border-[#0D4D56] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#DFE4E8] bg-white">
                      {DISCIPLINE_ICONS[item.slug]}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-[#526174] group-hover:text-[#0D4D56]" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-[#101D30] group-hover:text-[#0D4D56]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#526174]">
                    {item.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#DFE4E8] pt-4 text-xs font-medium text-[#101D30]">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0D4D56]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D4D56]">
                  <span>View Scope</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#DFE4E8] bg-[#F8F9FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-[#101D30]">
            Specialized Rules Across Vessel Types
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {VESSEL_SEGMENTS.map((seg) => (
              <div
                key={seg.type}
                className="rounded-2xl border border-[#DFE4E8] bg-white p-6"
              >
                <h3 className="text-lg font-bold text-[#101D30]">{seg.type}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526174]">
                  {seg.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
