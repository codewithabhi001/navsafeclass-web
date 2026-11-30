import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Scale, Globe2, Award, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { NavSafeLogo } from "@/components/NavSafeLogo";
import { AboutAccordion } from "@/components/AboutAccordion";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About NavSafe Classification & Survey — headquartered in Mumbai, India, delivering independent ship classification rules, statutory surveys, and technical governance.",
};

const GOVERNANCE_CARDS = [
  {
    icon: <Scale className="h-5 w-5 text-[#0e7c6b]" />,
    title: "Strict Impartiality",
    text: "Zero financial ties to shipbuilders, fleet operators, or cargo underwriters preserve objective survey judgment.",
  },
  {
    icon: <Shield className="h-5 w-5 text-[#0e7c6b]" />,
    title: "Risk-Based Rules",
    text: "Our naval engineering committees pair classical scantling rules with FSA, FMEA, and HAZOP safety assessments.",
  },
  {
    icon: <Globe2 className="h-5 w-5 text-[#0e7c6b]" />,
    title: "Indian Maritime Reach",
    text: "Surveyors positioned across Mumbai, Kandla, Chennai, Kochi, and Visakhapatnam respond rapidly to port calls.",
  },
  {
    icon: <Award className="h-5 w-5 text-[#0e7c6b]" />,
    title: "Verified Registry",
    text: "Every Certificate of Class is traceable through our public QR verification portal backed by Mumbai HQ.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        title="About NavSafe Classification & Survey"
        subtitle="Headquartered in Mumbai, India, NavSafe establishes independent technical standards for vessel strength, machinery safety, and statutory maritime compliance."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        image="/images/hero-vessel-ocean.jpg"
        imageAlt="Commercial vessel operating under NavSafe classification standards"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <NavSafeLogo variant="dark" compact />
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#091526] sm:text-4xl">
              Advancing Safe Seas Through Objective Verification
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#3c4d66] sm:text-lg">
              NavSafe Classification &amp; Survey provides shipowners, yards,
              charterers, and maritime authorities with dependable rules and
              field inspections. Our surveyors examine structural hulls, prime
              movers, auxiliary machinery, and safety management systems across
              every phase of a vessel&apos;s service life.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#3c4d66]">
              Supporting fleet operations across India, our naval architects and
              marine engineers work directly with fleet superintendents to
              resolve technical matters efficiently and maintain uninterrupted
              seaworthiness.
            </p>
          </div>

          <div id="governance" className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GOVERNANCE_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-[#dce3ee] bg-[#f6f8fb] p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#dce3ee] bg-white">
                  {card.icon}
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#091526]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3c4d66]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#dce3ee] bg-[#f6f8fb] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#091526]">
              How NavSafe Safeguards Maritime Operations
            </h2>
            <p className="mt-3 text-sm text-[#3c4d66] sm:text-base">
              Expand each area below to review our rule administration, public
              mandate, maritime authorizations, and fleet lifecycle support.
            </p>
          </div>

          <AboutAccordion />

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/classification"
              className="inline-flex items-center gap-2 rounded-md bg-[#091526] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0e7c6b]"
            >
              <span>Explore Classification</span>
              <ArrowUpRight className="h-4 w-4 text-[#e2c26b]" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-[#dce3ee] bg-white px-6 py-3 text-sm font-semibold text-[#091526] transition-colors hover:border-[#091526]"
            >
              <span>Contact Mumbai HQ</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
