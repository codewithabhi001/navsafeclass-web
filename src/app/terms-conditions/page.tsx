import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { BRAND } from "@/data/navsafe";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing access to the NavSafe Classification & Survey website, Vessel Verification Registry, and general classification rules framework.",
};

const TERMS_SECTIONS = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    items: [
      `By accessing this website and public registry maintained by ${BRAND.name} ("NavSafe"), you agree to abide by these Terms & Conditions and all applicable maritime regulations.`,
      "These digital terms govern general website usage and informational portals. Specific vessel classification surveys, statutory delegations, and industrial component audits remain additionally governed by signed NavSafe Survey Agreements and current Published Class Rules.",
    ],
  },
  {
    id: "classification-nature",
    title: "2. Nature of Classification & Survey Services",
    items: [
      "Classification rules and survey opinions express independent engineering judgment based on conditions observed at the specific time and scope of attendance. A Certificate of Class does not constitute a warranty of seaworthiness, merchantability, or uninterrupted vessel operation beyond documented survey parameters.",
      "Shipowners and operators retain sole statutory responsibility for safe manning, maintenance, cargo stowage, and continuous vessel compliance between periodical surveys.",
    ],
  },
  {
    id: "registry-verification",
    title: "3. Public Certificate Verification Portal",
    items: [
      "Information surfaced in the NavSafe Verification Portal reflects recorded class status and statutory issuance data as logged by our Registry Office. Users must not scrape, automate bulk extraction, or misrepresent verification outputs.",
      "Where an interim certificate or recent survey endorsement has been issued onboard within 48 hours, direct confirmation should be obtained from the NavSafe Registry Desk.",
    ],
  },
  {
    id: "intellectual-property",
    title: "4. Intellectual Property",
    items: [
      "All NavSafe Class Rules, technical schematics, brand marks, training curricula, and digital layouts published on this website remain the intellectual property of NavSafe Classification & Survey and may not be reproduced commercially without prior written consent.",
    ],
  },
  {
    id: "limitation-liability",
    title: "5. Limitation of Liability",
    items: [
      "To the maximum extent permitted under applicable maritime and commercial law, NavSafe, its officers, surveyors, and technical personnel shall not be liable for indirect, consequential, charter-hire, or cargo-delay losses arising from reliance on public website content or registry portal outages.",
    ],
  },
  {
    id: "governing-law",
    title: "6. Governing Law & Inquiries",
    items: [
      `Questions concerning these Terms & Conditions or official classification rule agreements may be directed to Email: ${BRAND.email} or by post to ${BRAND.hqAddress}.`,
    ],
  },
];

export default function TermsConditionsPage() {
  return (
    <div>
      <PageHero
        compact
        badge="LEGAL & GOVERNANCE"
        title="Terms & Conditions"
        subtitle="Terms governing access to NavSafe Classification & Survey digital portals, certificate verification tools, and classification rule principles."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section className="bg-[#F8F9FA] py-14 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-2xl border border-[#DFE4E8] bg-white p-6">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0D4D56]">
                  CLAUSES INDEX
                </div>
                <div className="mt-1 font-mono text-[11px] text-[#526174]">
                  Effective Date: November 2026
                </div>
                <ul className="mt-4 space-y-2.5 border-t border-[#F1F4F7] pt-4 text-sm">
                  {TERMS_SECTIONS.map((sec) => (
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
                    href="/privacy-policy"
                    className="font-semibold text-[#0D4D56] hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </aside>

            {/* Body */}
            <div className="lg:col-span-8">
              <div className="space-y-8 rounded-2xl border border-[#DFE4E8] bg-white p-6 sm:p-10">
                {TERMS_SECTIONS.map((sec) => (
                  <article key={sec.id} id={sec.id} className="scroll-mt-28">
                    <h2 className="text-xl font-bold text-[#101D30] sm:text-2xl">
                      {sec.title}
                    </h2>
                    <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#526174] sm:text-base">
                      {sec.items.map((text) => (
                        <p key={text}>{text}</p>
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
