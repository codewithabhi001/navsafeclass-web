"use client";

import React, { useState } from "react";
import {
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Compass,
} from "lucide-react";
import { REGIONAL_DESKS, BRAND } from "@/data/navsafe";
import { NavSafeLogo } from "./NavSafeLogo";

const INDIA_PORT_COORDS: Record<string, { x: number; y: number }> = {
  kandla: { x: 162, y: 120 },
  mumbai: { x: 196, y: 168 },
  kochi: { x: 230, y: 245 },
  chennai: { x: 276, y: 214 },
  visakhapatnam: { x: 312, y: 174 },
};

const API_BASE_URL = "/api";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactDeskForm() {
  const [activeDeskId, setActiveDeskId] = useState(REGIONAL_DESKS[0].id);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [vesselOrCompany, setVesselOrCompany] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeDesk =
    REGIONAL_DESKS.find((d) => d.id === activeDeskId) ?? REGIONAL_DESKS[0];

  const validate = () => {
    const errors: ContactErrors = {};
    if (name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters.";
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = "Enter a valid email address.";
    }
    if (subject.trim().length < 3) {
      errors.subject = "Subject must be at least 3 characters.";
    }
    if (message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          deskCity: activeDesk.city,
          name: name.trim(),
          email: email.trim(),
          companyOrImo: vesselOrCompany.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg =
          (Array.isArray(data?.message) ? data.message[0] : data?.message) ||
          "Failed to send inquiry.";
        throw new Error(msg);
      }
      setSubmittedRef(data.referenceCode);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to submit inquiry. Please verify the backend service is running."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setSubmitError(null);
    setFieldErrors({});
    setName("");
    setEmail("");
    setVesselOrCompany("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="space-y-12">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Indian Regional Survey Stations */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#dce3ee] bg-white p-6 shadow-xs sm:p-8">
            <NavSafeLogo variant="dark" compact />
            <h2 className="mt-4 text-2xl font-bold text-[#091526]">
              Indian Survey Stations
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3c4d66]">
              Select an Indian port office below for vessel attendance, plan
              appraisal, or statutory certification support.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {REGIONAL_DESKS.map((desk) => (
                <button
                  key={desk.id}
                  type="button"
                  onClick={() => setActiveDeskId(desk.id)}
                  className={`rounded-md border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    desk.id === activeDesk.id
                      ? "border-[#0e7c6b] bg-[#091526] text-white"
                      : "border-[#dce3ee] bg-[#f6f8fb] text-[#091526] hover:border-[#0e7c6b]"
                  }`}
                >
                  {desk.city}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-[#dce3ee] bg-[#f6f8fb] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0e7c6b]">
                  {activeDesk.region}
                </span>
                <span className="font-mono text-[11px] text-[#667790]">
                  {activeDesk.timezone}
                </span>
              </div>
              <h3 className="mt-1 text-lg font-bold text-[#091526]">
                {activeDesk.city} Survey Desk
              </h3>
              <p className="text-xs font-medium text-[#667790]">
                {activeDesk.role}
              </p>

              <div className="mt-4 space-y-3 border-t border-[#dce3ee] pt-4 text-sm text-[#3c4d66]">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#0e7c6b]" />
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-mono text-xs font-semibold text-[#091526] hover:text-[#0e7c6b]"
                  >
                    Email: {BRAND.email}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#c59b38]" />
                  <span className="font-mono text-xs">
                    {activeDesk.timezone} · Online Survey &amp; Technical Desk
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Survey & Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#dce3ee] bg-white p-6 shadow-xs sm:p-8">
            <div className="border-b border-[#edf1f7] pb-5">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0e7c6b]">
                SURVEY &amp; TECHNICAL INQUIRY
              </div>
              <h2 className="mt-1 text-2xl font-bold text-[#091526]">
                Send an Inquiry to {activeDesk.city} Desk
              </h2>
            </div>

            {submittedRef ? (
              <div className="my-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0e7c6b]" />
                  <div>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0e7c6b]">
                      RECORDED IN REGISTRY: {submittedRef}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-[#091526]">
                      Inquiry Logged for {activeDesk.city} Desk
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3c4d66]">
                      Thank you, <span className="font-semibold">{name}</span>.
                      Your inquiry regarding{" "}
                      <span className="font-semibold">&ldquo;{subject}&rdquo;</span>{" "}
                      has been saved in the NavSafe Registry for our{" "}
                      {activeDesk.city} team ({BRAND.email}). For urgent
                      attendance follow-ups, email{" "}
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="font-mono font-semibold text-[#091526] underline"
                      >
                        {BRAND.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-5 rounded-md bg-[#091526] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0e7c6b]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {submitError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
                  >
                    {submitError}
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#091526]"
                    >
                      Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      maxLength={100}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (fieldErrors.name) {
                          setFieldErrors((p) => ({ ...p, name: undefined }));
                        }
                      }}
                      placeholder="Full Name"
                      className={`mt-1.5 w-full rounded-lg border bg-[#f6f8fb] px-4 py-3 text-sm text-[#091526] placeholder:text-[#667790] focus:bg-white focus:outline-none ${
                        fieldErrors.name
                          ? "border-red-400 focus:border-red-500"
                          : "border-[#dce3ee] focus:border-[#0e7c6b]"
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#091526]"
                    >
                      Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      maxLength={160}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) {
                          setFieldErrors((p) => ({ ...p, email: undefined }));
                        }
                      }}
                      placeholder="superintendent@company.in"
                      className={`mt-1.5 w-full rounded-lg border bg-[#f6f8fb] px-4 py-3 text-sm text-[#091526] placeholder:text-[#667790] focus:bg-white focus:outline-none ${
                        fieldErrors.email
                          ? "border-red-400 focus:border-red-500"
                          : "border-[#dce3ee] focus:border-[#0e7c6b]"
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-vessel"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#091526]"
                    >
                      Company / Vessel IMO
                    </label>
                    <input
                      id="contact-vessel"
                      type="text"
                      maxLength={120}
                      value={vesselOrCompany}
                      onChange={(e) => setVesselOrCompany(e.target.value)}
                      placeholder="Shipping Company or IMO Number"
                      className="mt-1.5 w-full rounded-lg border border-[#dce3ee] bg-[#f6f8fb] px-4 py-3 text-sm text-[#091526] placeholder:text-[#667790] focus:border-[#0e7c6b] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#091526]"
                    >
                      Subject <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      maxLength={150}
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        if (fieldErrors.subject) {
                          setFieldErrors((p) => ({ ...p, subject: undefined }));
                        }
                      }}
                      placeholder="Survey Attendance / Plan Review / Training"
                      className={`mt-1.5 w-full rounded-lg border bg-[#f6f8fb] px-4 py-3 text-sm text-[#091526] placeholder:text-[#667790] focus:bg-white focus:outline-none ${
                        fieldErrors.subject
                          ? "border-red-400 focus:border-red-500"
                          : "border-[#dce3ee] focus:border-[#0e7c6b]"
                      }`}
                    />
                    {fieldErrors.subject && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#091526]"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (fieldErrors.message) {
                        setFieldErrors((p) => ({ ...p, message: undefined }));
                      }
                    }}
                    placeholder="Provide Indian port of attendance, vessel ETA/ETD, survey scope, or certificate inquiry details..."
                    className={`mt-1.5 w-full rounded-lg border bg-[#f6f8fb] px-4 py-3 text-sm text-[#091526] placeholder:text-[#667790] focus:bg-white focus:outline-none ${
                      fieldErrors.message
                        ? "border-red-400 focus:border-red-500"
                        : "border-[#dce3ee] focus:border-[#0e7c6b]"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0e7c6b] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#149e88] disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? "Sending..." : "Send Survey Inquiry"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Indian Coastline & Port Network Chart */}
      <div className="overflow-hidden rounded-2xl border border-[#162e52] bg-[#071222] text-white">
        <div className="grid items-center lg:grid-cols-12">
          <div className="p-6 sm:p-8 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#e2c26b]">
              <Compass className="h-4 w-4 text-[#149e88]" />
              <span>INDIAN MARITIME NETWORK</span>
            </div>
            <h3 className="mt-2 text-2xl font-bold">
              {activeDesk.city} · {activeDesk.region}
            </h3>
            <p className="mt-2 font-mono text-xs text-[#7be0cd]">
              {activeDesk.coordinates} · {activeDesk.timezone}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {activeDesk.role}
            </p>
            <div className="mt-6">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#0e7c6b] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#149e88]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email: {BRAND.email}</span>
              </a>
            </div>
          </div>

          <div className="border-t border-white/10 p-4 sm:p-6 lg:col-span-7 lg:border-l lg:border-t-0">
            <svg
              viewBox="0 0 520 280"
              className="h-auto w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="NavSafe Indian coastal port station network map"
            >
              <path
                d="M170 40 L295 36 L340 85 L370 120 L318 168 L280 212 L252 260 L226 248 L206 205 L192 162 L152 128 L166 104 L158 75 Z"
                fill="rgba(255,255,255,0.06)"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1.4"
              />
              <path
                d="M162 120 Q176 146 196 168 Q208 212 230 245 Q255 262 276 214 Q298 192 312 174"
                stroke="#149e88"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />
              <text x="64" y="210" fill="rgba(148,163,184,0.45)" fontSize="10" fontFamily="monospace">
                ARABIAN SEA
              </text>
              <text x="355" y="210" fill="rgba(148,163,184,0.45)" fontSize="10" fontFamily="monospace">
                BAY OF BENGAL
              </text>

              {REGIONAL_DESKS.map((desk) => {
                const pos = INDIA_PORT_COORDS[desk.id];
                const isSelected = desk.id === activeDesk.id;
                const labelOnLeft =
                  desk.id === "kandla" ||
                  desk.id === "mumbai" ||
                  desk.id === "kochi";
                return (
                  <g
                    key={desk.id}
                    onClick={() => setActiveDeskId(desk.id)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r="14"
                        stroke="#e2c26b"
                        strokeWidth="1.2"
                        strokeDasharray="2 2"
                        fill="rgba(226,194,107,0.14)"
                      />
                    )}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isSelected ? 6 : 4.5}
                      fill={isSelected ? "#e2c26b" : "#149e88"}
                      stroke="#071222"
                      strokeWidth="1.5"
                    />
                    <text
                      x={labelOnLeft ? pos.x - 10 : pos.x + 10}
                      y={pos.y + 4}
                      textAnchor={labelOnLeft ? "end" : "start"}
                      fill={isSelected ? "#ffffff" : "#cbd5e1"}
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight={isSelected ? "bold" : "normal"}
                    >
                      {desk.city.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
