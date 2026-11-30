import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { BRAND } from "@/data/navsafe";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for NavSafe Classification & Survey governing website inquiries, vessel verification registry lookups, and maritime technical correspondence.",
};

const POLICY_SECTIONS = [
  {
    id: "overview",
    title: "1. Scope & Data Stewardship",
    paragraphs: [
      `${BRAND.name} ("NavSafe", "we", "our") respects the confidentiality and privacy of shipowners, maritime managers, seafarers, Flag Administrations, and visitors accessing our digital services.`,
      "This Privacy Policy explains how personal and vessel-related information is collected, processed, stored, and safeguarded across our public website, Certificate Verification Portal, and Survey Inquiry desks.",
    ],
  },
  {
    id: "information-collected",
    title: "2. Information We Collect",
    paragraphs: [
      "Contact & Survey Requests: When you submit a survey inquiry, training registration request, or plan appraisal notice, we collect your name, business email address, company or vessel identifier, and correspondence details solely to respond and coordinate technical attendance.",
      "Public Registry Lookups: Queries submitted through our Vessel Certificate Verification portal (Class Assigned Number or IMO Number) are processed to confirm vessel class status and statutory certificate validity.",
      "Operational Telemetry: Standard server logs (timestamp, requested route, browser type) may be maintained briefly for cybersecurity integrity and availability monitoring.",
    ],
  },
  {
    id: "purpose-disclosure",
    title: "3. Lawful Use & Statutory Disclosures",
    paragraphs: [
      "NavSafe does not sell, rent, or commercialize personal contact data to third-party marketing brokers.",
      "Technical vessel particulars, survey statuses, and statutory records may be shared strictly where legally required with authorizing Flag Administrations, Port State Control authorities, or authorized vessel managers in fulfillment of maritime safety obligations.",
    ],
  },
  {
    id: "security-retention",
    title: "4. Security & Data Retention",
    paragraphs: [
      "We apply role-based access controls, encrypted transport protocols, and periodic archive reviews across technical correspondence and vessel registry databases. Personal inquiry data is retained only for as long as necessary to fulfill operational, audit, or statutory record-keeping periods.",
    ],
  },
  {
    id: "your-rights",
    title: "5. Access, Correction & Contact",
    paragraphs: [
      `You may request access to, correction of, or deletion of personal contact records held by NavSafe (subject to mandatory maritime statutory record obligations) by writing to our registry desk at Email: ${BRAND.email} or by post to ${BRAND.hqAddress}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageHero
        compact
        badge="LEGAL & GOVERNANCE"
        title="Privacy Policy"
        subtitle="How NavSafe Classification & Survey handles contact inquiries, registry verification queries, and statutory maritime documentation responsibly."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="bg-[#F8F9FA] py-14 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Sidebar Navigation */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-2xl border border-[#DFE4E8] bg-white p-6">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0D4D56]">
                  DOCUMENT OUTLINE
                </div>
                <div className="mt-1 font-mono text-[11px] text-[#526174]">
                  Effective Date: November 2026
                </div>
                <ul className="mt-4 space-y-2.5 border-t border-[#F1F4F7] pt-4 text-sm">
                  {POLICY_SECTIONS.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="text-[#526174] transition-colors hover:text-[#0D4D56]"
                      >
                        {sec.title}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-[#F1F4F7] pt-4 text-xs text-[#526174]">
                  Related:{" "}
                  <Link
                    href="/terms-conditions"
                    className="font-semibold text-[#0D4D56] hover:underline"
                  >
                    Terms &amp; Conditions
                  </Link>
                </div>
              </div>
            </aside>

            {/* Legal Clauses */}
            <div className="lg:col-span-8">
              <div className="space-y-8 rounded-2xl border border-[#DFE4E8] bg-white p-6 sm:p-10">
                {POLICY_SECTIONS.map((sec) => (
                  <article key={sec.id} id={sec.id} className="scroll-mt-28">
                    <h2 className="text-xl font-bold text-[#101D30] sm:text-2xl">
                      {sec.title}
                    </h2>
                    <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#526174] sm:text-base">
                      {sec.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
