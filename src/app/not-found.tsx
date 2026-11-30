import Link from "next/link";
import { Compass, ArrowLeft, ShieldCheck } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-naval-grid flex flex-1 items-center justify-center px-4 py-24">
      <div className="max-w-lg rounded-xl border border-[#cfd9e6] bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#0f2744] text-[#93c5fd]">
          <Compass className="h-7 w-7" />
        </div>
        <div className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#1b4d89]">
          NAVSAFE CHART ERROR · 404
        </div>
        <h1 className="mt-2 text-3xl font-bold text-[#0f2138]">
          Route Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#3b4f69]">
          The requested chart coordinate or technical page could not be located.
          Return to the homepage or open the Vessel Certificate Verification
          portal.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0f2138] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1b4d89]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/verification"
            className="inline-flex items-center gap-2 rounded-md border border-[#cfd9e6] bg-[#f3f6fa] px-5 py-2.5 text-sm font-semibold text-[#0f2138] hover:border-[#0f2138]"
          >
            <ShieldCheck className="h-4 w-4 text-[#1b4d89]" />
            <span>Verify Vessel</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
