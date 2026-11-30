import Link from "next/link";
import { Compass, ArrowLeft, ShieldCheck } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-naval-grid flex flex-1 items-center justify-center px-4 py-24">
      <div className="max-w-lg rounded-2xl border border-[#DFE4E8] bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#062B40] text-[#F2C46D]">
          <Compass className="h-7 w-7" />
        </div>
        <div className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D4D56]">
          NAVSAFE CHART ERROR · 404
        </div>
        <h1 className="mt-2 text-3xl font-bold text-[#101D30]">
          Route Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#526174]">
          The requested chart coordinate or technical page could not be located.
          Return to the homepage or open the Vessel Certificate Verification
          portal.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#101D30] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D4D56]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/verification"
            className="inline-flex items-center gap-2 rounded-md border border-[#DFE4E8] bg-[#F8F9FA] px-5 py-2.5 text-sm font-semibold text-[#101D30] hover:border-[#101D30]"
          >
            <ShieldCheck className="h-4 w-4 text-[#0D4D56]" />
            <span>Verify Vessel</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
