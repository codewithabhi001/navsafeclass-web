import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { TrainingSyllabusTabs } from "@/components/TrainingSyllabusTabs";

export const metadata: Metadata = {
  title: "Training",
  description:
    "NavSafe Maritime Training — Auditing Maritime Safety Management Systems (SMS), ISM Code Implementation & DPA Training, and ISPS Code Security Officer courses.",
};

export default function TrainingPage() {
  return (
    <div>
      <PageHero
        title="Maritime Safety & Compliance Training"
        subtitle="Practical competency courses taught by active NavSafe lead auditors for superintendents, DPAs, and shipboard officers across SMS, ISM, and ISPS compliance."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Training" },
        ]}
        image="/images/hero-vessel-ocean.jpg"
        imageAlt="NavSafe Maritime Training supporting fleet safety"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#101D30] sm:text-4xl">
              Auditing Maritime Safety Management Systems
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3b4f69]">
              Effective regulatory compliance depends on capable personnel
              ashore and onboard. Conducted by the NavSafe Maritime Training
              Faculty in Mumbai, Chennai, and Kochi, our programs translate IMO
              conventions into repeatable operational practices.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#3b4f69]">
              Workshops cover real Port State Control case studies, audit
              interview technique, and root-cause corrective action planning.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#cfd9e6] bg-[#F8F9FA] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#101D30]">
              SMS, ISM &amp; ISPS Programs
            </h2>
            <p className="mt-2 text-sm text-[#3b4f69] sm:text-base">
              Select a course below to review objectives and target roles.
            </p>
          </div>

          <TrainingSyllabusTabs />
        </div>
      </section>
    </div>
  );
}
