import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CLASSIFICATION_STAGES, SURVEY_CATEGORIES } from "@/data/navsafe";

export const metadata: Metadata = {
  title: "Classification",
  description:
    "NavSafe Ship Classification rules, 5-stage newbuilding & class assignment process, and survey cycle coverage.",
};

export default function ClassificationPage() {
  return (
    <div>
      <PageHero
        title="Ship Classification"
        subtitle="Independent technical standards for vessel design, hull strength, propulsion, and essential safety systems — verified throughout a ship’s service life."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Classification" },
        ]}
        image="/images/hero-drydock-hull.jpg"
        imageAlt="Ship hull and bronze propeller undergoing dry-dock classification inspection"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold tracking-tight text-[#101D30]">
                Engineering Rules Built on Risk Assessment
              </h2>

              <div className="mt-6 grid gap-6 text-sm leading-relaxed text-[#526174] sm:grid-cols-2 sm:text-base">
                <p>
                  Ship classification combines published technical rules for
                  hull strength and essential machinery with continuous physical
                  verification during construction and operation. Selecting a
                  dependable classification society safeguards crew welfare,
                  cargo, and asset longevity.
                </p>
                <p>
                  NavSafe applies Formal Safety Assessment (FSA), Failure Mode
                  and Effects Analysis (FMEA), and HAZOP methodologies alongside
                  empirical sea-going feedback so our classification processes
                  stay aligned with modern shipping demands.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#DFE4E8]">
                <Image
                  src="/images/hero-vessel-ocean.jpg"
                  alt="Classified ocean container vessel underway"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] p-6 sm:p-10">
            <h2 className="text-2xl font-bold text-[#101D30] sm:text-3xl">
              The 5-Stage Classification Process
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-5">
              {CLASSIFICATION_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className="flex flex-col rounded-2xl border border-[#DFE4E8] bg-white p-5"
                >
                  <span className="font-mono text-xs font-bold text-[#0D4D56]">
                    {stage.step}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[#101D30]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#526174]">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#DFE4E8] bg-[#F8F9FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#101D30]">
              Variety of Class Surveys
            </h2>
            <p className="mt-3 text-base text-[#526174]">
              Vessels undergo scheduled and occasional surveys to verify hull
              condition, watertight integrity, and machinery reliability.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {SURVEY_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DFE4E8] bg-white p-7"
              >
                <div>
                  <h3 className="text-2xl font-bold text-[#101D30]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526174]">
                    {category.summary}
                  </p>

                  <ul className="mt-5 space-y-3 border-t border-[#F1F4F7] pt-5">
                    {category.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#526174]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D4D56]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#0D4D56] bg-[#062B40] p-8 text-white md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h3 className="text-xl font-bold sm:text-2xl">
                Classification is a continuous commitment to vessel seaworthiness
                and safety.
              </h3>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#0D4D56] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#083B43]"
            >
              <span>Schedule a Class Survey</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
