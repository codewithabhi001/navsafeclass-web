import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { VerificationPortal } from "@/components/VerificationPortal";

export const metadata: Metadata = {
  title: "Verification",
  description:
    "Verify NavSafe Classification & Survey vessel certificates, IMO numbers, issue dates, and validity status.",
};

export default function VerificationPage() {
  return (
    <div>
      <PageHero
        compact
        title="Vessel Certificate Verification"
        subtitle="Verify vessel particulars, IMO number, certificate validity, and issuing status using a Certificate Number or QR scan link."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Verification" }]}
      />

      <section className="bg-[#F8F9FA] py-12 sm:py-16 print:bg-white print:py-0">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-[#DFE4E8] bg-white p-8 font-mono text-sm text-[#526174]">
                Loading NavSafe Verification Portal...
              </div>
            }
          >
            <VerificationPortal />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
