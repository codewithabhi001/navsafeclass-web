"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Search,
  ShieldCheck,
  AlertTriangle,
  Copy,
  Check,
  Printer,
  Download,
  Ship,
  CalendarCheck,
  ArrowUpRight,
  Ban,
} from "lucide-react";
import { NavSafeLogo } from "./NavSafeLogo";

interface LiveCertificate {
  id: number;
  certificateNumber: string;
  imoNumber: string;
  vesselName: string;
  certificateType: string;
  ownerClient: string;
  portOfRegistry: string;
  grossTonnage: string;
  issueDate: string;
  validUntil: string;
  status: "VALID" | "EXPIRED" | "SUSPENDED";
  effectiveStatus: "VALID" | "EXPIRED" | "SUSPENDED";
  daysRemaining: number;
  remarks: string;
  issuingOffice: string;
  verificationHash: string;
  qrTargetUrl: string;
  qrPngDataUrl: string;
  isNew?: boolean;
  templateCode?: string | null;
  createdAt?: string;
}

const API_BASE_URL = "/api";

function downloadVerificationSlipPng(record: LiveCertificate) {
  const canvas = document.createElement("canvas");
  canvas.width = 1240;
  canvas.height = 1600;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // White paper background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Outer border
  ctx.strokeStyle = "#DFE4E8";
  ctx.lineWidth = 4;
  ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

  // Top Deep Ocean Navy Header Band
  ctx.fillStyle = "#062B40";
  ctx.fillRect(36, 36, canvas.width - 72, 190);

  // Bottom golden brass accent bar under header
  ctx.fillStyle = "#B88628";
  ctx.fillRect(36, 226, canvas.width - 72, 8);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText("NAVSAFE CLASSIFICATION & SURVEY", 80, 112);

  ctx.fillStyle = "#F2C46D";
  ctx.font = "bold 18px monospace";
  ctx.fillText("OFFICIAL CERTIFICATE VERIFICATION RECORD", 80, 154);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "16px sans-serif";
  ctx.fillText(
    "13 London Wall, London 5PD, UK · Email: info@navsafeclass.com",
    80,
    190
  );

  // Status Pill
  const statusColor =
    record.effectiveStatus === "VALID"
      ? "#0D4D56"
      : record.effectiveStatus === "SUSPENDED"
        ? "#b91c1c"
        : "#b45309";
  ctx.fillStyle = statusColor;
  ctx.fillRect(80, 275, 210, 44);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 20px monospace";
  ctx.fillText(record.effectiveStatus, 102, 304);

  // Vessel Headline
  ctx.fillStyle = "#101D30";
  ctx.font = "bold 40px sans-serif";
  ctx.fillText(record.vesselName, 80, 382);

  ctx.fillStyle = "#526174";
  ctx.font = "22px sans-serif";
  ctx.fillText(record.certificateType.slice(0, 68), 80, 422);

  // Structured rows
  const rows: [string, string][] = [
    ["Certificate Number", record.certificateNumber],
    ["IMO Number", record.imoNumber],
    ["Vessel Name", record.vesselName],
    ["Issue Date", record.issueDate],
    ["Valid Until", record.validUntil],
    [
      "Validity Status",
      record.effectiveStatus === "SUSPENDED"
        ? "Suspended"
        : record.daysRemaining >= 0
          ? `Valid (${record.daysRemaining} days remaining)`
          : `Expired (${Math.abs(record.daysRemaining)} days ago)`,
    ],
    ["Registered Owner / Client", record.ownerClient || "—"],
    ["Port of Registry", record.portOfRegistry],
    ["Gross Tonnage", record.grossTonnage || "—"],
    ["Issuing Office", record.issuingOffice],
    ["Verification Hash", record.verificationHash],
  ];

  let y = 490;
  for (const [label, value] of rows) {
    ctx.fillStyle = "#F8F9FA";
    ctx.fillRect(80, y - 32, 740, 58);
    ctx.strokeStyle = "#DFE4E8";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(80, y - 32, 740, 58);

    ctx.fillStyle = "#526174";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText(label.toUpperCase(), 100, y - 6);

    ctx.fillStyle = "#101D30";
    ctx.font = "bold 19px monospace";
    ctx.fillText(value.slice(0, 46), 100, y + 18);
    y += 72;
  }

  // Remarks
  if (record.remarks) {
    ctx.fillStyle = "#526174";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("Endorsement / Remarks:", 80, y + 14);
    ctx.font = "17px sans-serif";
    ctx.fillText(record.remarks.slice(0, 95), 80, y + 42);
  }

  // Footer
  ctx.strokeStyle = "#DFE4E8";
  ctx.beginPath();
  ctx.moveTo(80, 1465);
  ctx.lineTo(1160, 1465);
  ctx.stroke();
  ctx.fillStyle = "#526174";
  ctx.font = "15px monospace";
  ctx.fillText(`Verify online: ${record.qrTargetUrl}`, 80, 1502);
  ctx.fillText(
    "Generated from NavSafe Classification & Survey Public Registry",
    80,
    1530
  );

  // Draw QR Code if available
  const triggerDownload = () => {
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `${record.certificateNumber}-Verification-Slip.png`;
    link.click();
  };

  if (record.qrPngDataUrl) {
    const qrImg = new window.Image();
    qrImg.onload = () => {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(860, 458, 300, 345);
      ctx.strokeStyle = "#DFE4E8";
      ctx.lineWidth = 2;
      ctx.strokeRect(860, 458, 300, 345);
      ctx.drawImage(qrImg, 885, 478, 250, 250);
      ctx.fillStyle = "#101D30";
      ctx.font = "bold 15px monospace";
      ctx.fillText("SCAN TO VERIFY", 936, 762);
      ctx.fillStyle = "#526174";
      ctx.font = "13px monospace";
      ctx.fillText(record.certificateNumber, 916, 784);
      triggerDownload();
    };
    qrImg.onerror = triggerDownload;
    qrImg.src = record.qrPngDataUrl;
  } else {
    triggerDownload();
  }
}

export function VerificationPortal() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeQuery = (
    searchParams.get("cert") ??
    searchParams.get("q") ??
    ""
  ).trim();

  const [draft, setDraft] = useState<{ value: string; syncedFrom: string } | null>(
    null
  );
  const [validationError, setValidationError] = useState<string | null>(null);
  const [results, setResults] = useState<LiveCertificate[]>([]);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [printRecord, setPrintRecord] = useState<LiveCertificate | null>(null);

  const inputValue =
    draft && draft.syncedFrom === activeQuery ? draft.value : activeQuery;

  useEffect(() => {
    if (!activeQuery) {
      return;
    }

    let cancelled = false;
    async function runLookup() {
      setLoading(true);
      setApiError(null);
      try {
        const res = await fetch(
          `${API_BASE_URL}/certificates/verify?q=${encodeURIComponent(activeQuery)}`,
          { cache: "no-store" }
        );
        const payload = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(
            (Array.isArray(payload?.message)
              ? payload.message[0]
              : payload?.message) || `Registry service returned ${res.status}`
          );
        }
        if (!cancelled) {
          setResults((payload as { results?: LiveCertificate[] }).results ?? []);
        }
      } catch (err) {
        if (!cancelled) {
          setApiError(
            err instanceof Error
              ? err.message
              : "Unable to reach the NavSafe Registry Server. Ensure the backend service is running."
          );
          setResults([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    runLookup();
    return () => {
      cancelled = true;
    };
  }, [activeQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputValue.trim();
    if (!cleaned) {
      setValidationError(
        "Enter a Certificate Number, 7-digit IMO Number, or Vessel Name."
      );
      return;
    }
    if (cleaned.length < 2) {
      setValidationError("Enter at least 2 characters to search.");
      return;
    }

    setValidationError(null);
    setDraft(null);
    router.replace(`/verification?q=${encodeURIComponent(cleaned)}`, {
      scroll: false,
    });
  };

  const handleCopyHash = (hash: string) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(hash);
      setCopiedHash(hash);
      setTimeout(() => setCopiedHash(null), 2000);
    }
  };

  const handlePrintRecord = (record: LiveCertificate) => {
    setPrintRecord(record);
    setTimeout(() => {
      window.print();
    }, 80);
  };

  const displayedResults = activeQuery ? results : [];
  const activePrintItem = printRecord ?? displayedResults[0] ?? null;

  return (
    <div>
      {/* Screen UI (Hidden in Print) */}
      <div className="space-y-8 print:hidden">
        {/* Lookup Card */}
        <div className="rounded-2xl border border-[#DFE4E8] bg-white p-6 shadow-xs sm:p-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0D4D56]">
              <ShieldCheck className="h-4 w-4 text-[#B88628]" />
              <span>Official Vessel Certificate Registry</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-[#101D30]">
              Verify Certificate Number, IMO Number, or Vessel
            </h2>
            <p className="mt-2 text-sm text-[#526174]">
              Scan a NavSafe QR code or enter the Certificate Number, IMO
              Number, or Vessel Name below to view live database validity
              records.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6">
            <label
              htmlFor="vessel-class-input"
              className="block text-sm font-semibold text-[#101D30]"
            >
              Certificate Number / IMO Number / Vessel Name{" "}
              <span className="text-red-600">*</span>
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526174]" />
                <input
                  id="vessel-class-input"
                  type="text"
                  maxLength={80}
                  value={inputValue}
                  onChange={(e) => {
                    setDraft({ value: e.target.value, syncedFrom: activeQuery });
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="Enter Certificate No., IMO No., or Vessel Name..."
                  aria-invalid={Boolean(validationError)}
                  className={`w-full rounded-lg border bg-[#F8F9FA] py-3 pl-10 pr-4 font-mono text-sm text-[#101D30] placeholder:text-[#526174] focus:bg-white focus:outline-none ${
                    validationError
                      ? "border-red-400 focus:border-red-500"
                      : "border-[#DFE4E8] focus:border-[#0D4D56]"
                  }`}
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#101D30] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D4D56]"
              >
                <span>{loading ? "Checking..." : "Verify Certificate"}</span>
              </button>
            </div>
            {validationError && (
              <p className="mt-2 text-xs font-medium text-red-600">
                {validationError}
              </p>
            )}
          </form>
        </div>

        {/* Backend Error */}
        {apiError && (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700"
          >
            {apiError}
          </div>
        )}

        {/* Loading */}
        {activeQuery && loading && (
          <div className="rounded-2xl border border-[#DFE4E8] bg-white p-8 font-mono text-sm text-[#526174]">
            Querying NavSafe Database for &ldquo;{activeQuery}&rdquo;...
          </div>
        )}

        {/* Matched Certificates */}
        {activeQuery && !loading && !apiError && displayedResults.length > 0 && (
          <div className="space-y-6">
            {displayedResults.map((record) => {
              const isValid = record.effectiveStatus === "VALID";
              const isSuspended = record.effectiveStatus === "SUSPENDED";

              return (
                <div
                  key={record.id}
                  className="overflow-hidden rounded-2xl border border-[#DFE4E8] bg-white shadow-sm"
                >
                  <div className="border-b border-white/10 bg-[#032233] p-6 text-white sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded bg-[#0D4D56] px-2.5 py-1 font-mono text-xs font-semibold text-white">
                            <Ship className="h-3.5 w-3.5" />
                            {record.certificateNumber}
                          </span>
                          <span className="font-mono text-xs text-slate-300">
                            IMO {record.imoNumber}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 font-mono text-[11px] font-semibold ${
                              isValid
                                ? "bg-emerald-500/20 text-emerald-300"
                                : isSuspended
                                  ? "bg-red-500/20 text-red-300"
                                  : "bg-amber-500/20 text-amber-300"
                            }`}
                          >
                            {isSuspended && <Ban className="h-3 w-3" />}
                            {record.effectiveStatus}
                          </span>
                          {(record.isNew ||
                            (record.createdAt &&
                              Date.now() - new Date(record.createdAt).getTime() <=
                                36 * 60 * 60 * 1000)) && (
                            <span className="inline-flex items-center rounded-full border border-[#F2C46D]/60 bg-[#F2C46D]/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F2C46D]">
                              NEW · {record.issueDate}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                          {record.vesselName}
                        </h3>
                        <p className="mt-1 text-sm text-[#F2C46D]">
                          {record.certificateType}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyHash(record.verificationHash)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-3 py-2 font-mono text-xs text-slate-200 hover:border-[#F2C46D]"
                        >
                          {copiedHash === record.verificationHash ? (
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span>
                            {copiedHash === record.verificationHash
                              ? "Copied"
                              : record.verificationHash}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => downloadVerificationSlipPng(record)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-3 py-2 text-xs font-medium text-white hover:bg-white/15"
                        >
                          <Download className="h-3.5 w-3.5 text-[#F2C46D]" />
                          <span>Download Slip</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handlePrintRecord(record)}
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#0D4D56] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#083B43]"
                        >
                          <Printer className="h-3.5 w-3.5" />
                          <span>Print Certificate</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                      <div className="rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] p-4">
                        <div className="text-xs font-medium text-[#526174]">
                          Vessel Name
                        </div>
                        <div className="mt-1 text-sm font-bold text-[#101D30]">
                          {record.vesselName}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] p-4">
                        <div className="text-xs font-medium text-[#526174]">
                          IMO Number
                        </div>
                        <div className="mt-1 font-mono text-sm font-bold text-[#101D30]">
                          {record.imoNumber}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] p-4">
                        <div className="text-xs font-medium text-[#526174]">
                          Certificate Number
                        </div>
                        <div className="mt-1 font-mono text-sm font-bold text-[#101D30]">
                          {record.certificateNumber}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] p-4">
                        <div className="text-xs font-medium text-[#526174]">
                          Validity Period
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 font-mono text-sm font-bold text-[#101D30]">
                          <CalendarCheck className="h-4 w-4 text-[#0D4D56]" />
                          <span>
                            {record.issueDate} &rarr; {record.validUntil}
                          </span>
                        </div>
                        <div
                          className={`mt-1 text-xs font-semibold ${
                            isValid ? "text-[#0D4D56]" : "text-amber-700"
                          }`}
                        >
                          {isSuspended
                            ? "Certificate currently suspended"
                            : record.daysRemaining >= 0
                              ? `Valid (${record.daysRemaining} days remaining)`
                              : `Expired (${Math.abs(record.daysRemaining)} days ago)`}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-4 border-t border-[#F1F4F7] pt-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <div className="text-xs text-[#526174]">
                          Registered Owner / Client
                        </div>
                        <div className="mt-0.5 font-medium text-[#101D30]">
                          {record.ownerClient || "—"}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#526174]">
                          Port of Registry
                        </div>
                        <div className="mt-0.5 font-medium text-[#101D30]">
                          {record.portOfRegistry}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#526174]">
                          Gross Tonnage
                        </div>
                        <div className="mt-0.5 font-mono text-xs font-semibold text-[#101D30]">
                          {record.grossTonnage || "—"}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#526174]">
                          Issuing Office
                        </div>
                        <div className="mt-0.5 font-medium text-[#101D30]">
                          {record.issuingOffice}
                        </div>
                      </div>
                    </div>

                    {record.remarks && (
                      <div className="mt-4 rounded-lg border border-[#DFE4E8] bg-[#F8F9FA] px-4 py-3 text-xs text-[#526174]">
                        <span className="font-semibold text-[#101D30]">
                          Endorsement / Remarks:
                        </span>{" "}
                        {record.remarks}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Not Found */}
        {activeQuery && !loading && !apiError && displayedResults.length === 0 && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
                <div>
                  <h3 className="text-lg font-bold text-[#101D30]">
                    No Certificate Record Found for &ldquo;{activeQuery}&rdquo;
                  </h3>
                  <p className="mt-1 text-sm text-[#526174]">
                    Please confirm the exact Certificate Number or IMO Number,
                    or contact our London HQ Registry Desk to confirm recent
                    issuances.
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#101D30] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D4D56]"
              >
                <span>Contact Survey Desk</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Dedicated Single-Page A4 Print Document (Visible ONLY when printing) */}
      {activePrintItem && (
        <div className="hidden bg-white text-[#101D30] print:block">
          <div className="border-2 border-[#101D30] p-8">
            {/* Official Letterhead */}
            <div className="flex items-start justify-between border-b-2 border-[#B88628] pb-5">
              <div>
                <NavSafeLogo variant="dark" />
                <p className="mt-2 text-xs text-[#526174]">
                  13 London Wall, London 5PD, UK
                </p>
                <p className="font-mono text-[11px] text-[#526174]">
                  Email: info@navsafeclass.com
                </p>
              </div>
              <div className="text-right">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4D56]">
                  CERTIFICATE VERIFICATION RECORD
                </div>
                <div
                  className={`mt-2 inline-block rounded px-3 py-1 font-mono text-xs font-bold ${
                    activePrintItem.effectiveStatus === "VALID"
                      ? "bg-[#0D4D56] text-white"
                      : activePrintItem.effectiveStatus === "SUSPENDED"
                        ? "bg-red-700 text-white"
                        : "bg-amber-600 text-white"
                  }`}
                >
                  STATUS: {activePrintItem.effectiveStatus}
                </div>
              </div>
            </div>

            {/* Vessel Title + QR */}
            <div className="mt-6 flex items-start justify-between gap-6">
              <div>
                <div className="font-mono text-xs text-[#526174]">
                  CERTIFICATE NO. {activePrintItem.certificateNumber}
                </div>
                <h1 className="mt-1 text-2xl font-bold text-[#101D30]">
                  {activePrintItem.vesselName}
                </h1>
                <p className="mt-1 text-sm font-semibold text-[#0D4D56]">
                  {activePrintItem.certificateType}
                </p>
              </div>

              {activePrintItem.qrPngDataUrl && (
                <div className="shrink-0 rounded-lg border border-[#DFE4E8] p-2 text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activePrintItem.qrPngDataUrl}
                    alt={`QR verification code for ${activePrintItem.certificateNumber}`}
                    className="h-28 w-28"
                  />
                  <div className="mt-1 font-mono text-[9px] text-[#526174]">
                    SCAN TO VERIFY
                  </div>
                </div>
              )}
            </div>

            {/* Particulars Table */}
            <table className="mt-6 w-full border-collapse text-sm">
              <tbody className="divide-y divide-[#DFE4E8] border border-[#DFE4E8]">
                <tr>
                  <th className="w-1/3 bg-[#F8F9FA] px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-[#526174]">
                    Vessel Name
                  </th>
                  <td className="px-4 py-2.5 font-semibold text-[#101D30]">
                    {activePrintItem.vesselName}
                  </td>
                </tr>
                <tr>
                  <th className="bg-[#F8F9FA] px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-[#526174]">
                    IMO Number
                  </th>
                  <td className="px-4 py-2.5 font-mono font-semibold text-[#101D30]">
                    {activePrintItem.imoNumber}
                  </td>
                </tr>
                <tr>
                  <th className="bg-[#F8F9FA] px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-[#526174]">
                    Certificate Number
                  </th>
                  <td className="px-4 py-2.5 font-mono font-semibold text-[#101D30]">
                    {activePrintItem.certificateNumber}
                  </td>
                </tr>
                <tr>
                  <th className="bg-[#F8F9FA] px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-[#526174]">
                    Issue Date
                  </th>
                  <td className="px-4 py-2.5 font-mono text-[#101D30]">
                    {activePrintItem.issueDate}
                  </td>
                </tr>
                <tr>
                  <th className="bg-[#F8F9FA] px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-[#526174]">
                    Valid Until
                  </th>
                  <td className="px-4 py-2.5 font-mono font-semibold text-[#101D30]">
                    {activePrintItem.validUntil} (
                    {activePrintItem.effectiveStatus === "SUSPENDED"
                      ? "Suspended"
                      : activePrintItem.daysRemaining >= 0
                        ? `${activePrintItem.daysRemaining} days remaining`
                        : `Expired ${Math.abs(activePrintItem.daysRemaining)} days ago`}
                    )
                  </td>
                </tr>
                <tr>
                  <th className="bg-[#F8F9FA] px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-[#526174]">
                    Registered Owner / Client
                  </th>
                  <td className="px-4 py-2.5 text-[#101D30]">
                    {activePrintItem.ownerClient || "—"}
                  </td>
                </tr>
                <tr>
                  <th className="bg-[#F8F9FA] px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-[#526174]">
                    Port of Registry
                  </th>
                  <td className="px-4 py-2.5 text-[#101D30]">
                    {activePrintItem.portOfRegistry}
                  </td>
                </tr>
                <tr>
                  <th className="bg-[#F8F9FA] px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-[#526174]">
                    Gross Tonnage
                  </th>
                  <td className="px-4 py-2.5 font-mono text-[#101D30]">
                    {activePrintItem.grossTonnage || "—"}
                  </td>
                </tr>
                <tr>
                  <th className="bg-[#F8F9FA] px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-[#526174]">
                    Issuing Office
                  </th>
                  <td className="px-4 py-2.5 text-[#101D30]">
                    {activePrintItem.issuingOffice}
                  </td>
                </tr>
                <tr>
                  <th className="bg-[#F8F9FA] px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-[#526174]">
                    Verification Hash
                  </th>
                  <td className="px-4 py-2.5 font-mono text-xs text-[#101D30]">
                    {activePrintItem.verificationHash}
                  </td>
                </tr>
              </tbody>
            </table>

            {activePrintItem.remarks && (
              <div className="mt-4 border border-[#DFE4E8] bg-[#F8F9FA] p-3 text-xs text-[#526174]">
                <span className="font-semibold text-[#101D30]">
                  Endorsement / Remarks:
                </span>{" "}
                {activePrintItem.remarks}
              </div>
            )}

            <div className="mt-6 border-t border-[#DFE4E8] pt-4 text-[11px] text-[#526174]">
              <div>Verification URL: {activePrintItem.qrTargetUrl}</div>
              <div className="mt-1">
                Issued electronically by NavSafe Classification &amp; Survey
                Public Registry. Verify live status online before relying on
                printed copies.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
