"use client";

import React, { useState } from "react";
import {
  MapPin,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Compass,
} from "lucide-react";
import { REGIONAL_DESKS, BRAND } from "@/data/navsafe";
import { NavSafeLogo } from "./NavSafeLogo";

const API_BASE_URL = "/api";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactDeskForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [vesselOrCompany, setVesselOrCompany] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeDesk = REGIONAL_DESKS[0];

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
        {/* Left: Global Headquarters */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#DFE4E8] bg-white p-6 shadow-xs sm:p-8">
            <NavSafeLogo variant="dark" compact />
            <h2 className="mt-4 text-2xl font-bold text-[#101D30]">
              Global Headquarters
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#526174]">
              Registered Office: <strong className="text-[#101D30]">{BRAND.hqAddress}</strong>.
              All vessel classification, plan appraisal, and statutory survey requests are coordinated centrally from our London headquarters.
            </p>

            <div className="mt-5 rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D4D56]">
                  {activeDesk.region}
                </span>
                <span className="rounded bg-[#101D30] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#F2C46D]">
                  HQ ONLY
                </span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-[#101D30]">
                {activeDesk.city} Survey &amp; Technical Desk
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#526174]">
                {activeDesk.role}
              </p>

              <div className="mt-4 space-y-3 border-t border-[#DFE4E8] pt-4 text-sm text-[#526174]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B88628]" />
                  <span>{BRAND.hqAddress}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#0D4D56]" />
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-mono text-xs font-semibold text-[#101D30] hover:text-[#0D4D56]"
                  >
                    Email: {BRAND.email}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#B88628]" />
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
          <div className="rounded-2xl border border-[#DFE4E8] bg-white p-6 shadow-xs sm:p-8">
            <div className="border-b border-[#F1F4F7] pb-5">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0D4D56]">
                SURVEY &amp; TECHNICAL INQUIRY
              </div>
              <h2 className="mt-1 text-2xl font-bold text-[#101D30]">
                Send an Inquiry to {activeDesk.city} Desk
              </h2>
            </div>

            {submittedRef ? (
              <div className="my-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0D4D56]" />
                  <div>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D4D56]">
                      RECORDED IN REGISTRY: {submittedRef}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-[#101D30]">
                      Inquiry Logged for {activeDesk.city} Desk
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#526174]">
                      Thank you, <span className="font-semibold">{name}</span>.
                      Your inquiry regarding{" "}
                      <span className="font-semibold">&ldquo;{subject}&rdquo;</span>{" "}
                      has been saved in the NavSafe Registry for our{" "}
                      {activeDesk.city} team ({BRAND.email}). For urgent
                      attendance follow-ups, email{" "}
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="font-mono font-semibold text-[#101D30] underline"
                      >
                        {BRAND.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-5 rounded-md bg-[#101D30] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D4D56]"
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
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101D30]"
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
                      className={`mt-1.5 w-full rounded-lg border bg-[#F8F9FA] px-4 py-3 text-sm text-[#101D30] placeholder:text-[#526174] focus:bg-white focus:outline-none ${
                        fieldErrors.name
                          ? "border-red-400 focus:border-red-500"
                          : "border-[#DFE4E8] focus:border-[#0D4D56]"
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
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101D30]"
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
                      className={`mt-1.5 w-full rounded-lg border bg-[#F8F9FA] px-4 py-3 text-sm text-[#101D30] placeholder:text-[#526174] focus:bg-white focus:outline-none ${
                        fieldErrors.email
                          ? "border-red-400 focus:border-red-500"
                          : "border-[#DFE4E8] focus:border-[#0D4D56]"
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
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101D30]"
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
                      className="mt-1.5 w-full rounded-lg border border-[#DFE4E8] bg-[#F8F9FA] px-4 py-3 text-sm text-[#101D30] placeholder:text-[#526174] focus:border-[#0D4D56] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101D30]"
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
                      className={`mt-1.5 w-full rounded-lg border bg-[#F8F9FA] px-4 py-3 text-sm text-[#101D30] placeholder:text-[#526174] focus:bg-white focus:outline-none ${
                        fieldErrors.subject
                          ? "border-red-400 focus:border-red-500"
                          : "border-[#DFE4E8] focus:border-[#0D4D56]"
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
                    className="block text-xs font-semibold uppercase tracking-wider text-[#101D30]"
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
                    placeholder="Provide port of attendance, vessel ETA/ETD, survey scope, or certificate inquiry details..."
                    className={`mt-1.5 w-full rounded-lg border bg-[#F8F9FA] px-4 py-3 text-sm text-[#101D30] placeholder:text-[#526174] focus:bg-white focus:outline-none ${
                      fieldErrors.message
                        ? "border-red-400 focus:border-red-500"
                        : "border-[#DFE4E8] focus:border-[#0D4D56]"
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0D4D56] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#083B43] disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? "Sending..." : "Send Survey Inquiry"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Global Headquarters Direct Band */}
      <div className="overflow-hidden rounded-2xl border border-[#0D4D56] bg-[#032233] p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C46D]">
              <Compass className="h-4 w-4 text-[#F2C46D]" />
              <span>UK GLOBAL HEADQUARTERS</span>
            </div>
            <h3 className="mt-2 text-2xl font-bold">
              {activeDesk.city} · {activeDesk.region}
            </h3>
            <p className="mt-1.5 font-mono text-xs text-[#F2C46D]">
              {activeDesk.coordinates} · {activeDesk.timezone}
            </p>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300">
              {activeDesk.role}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-[#0D4D56] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#083B43]"
            >
              <Mail className="h-4 w-4 text-[#F2C46D]" />
              <span>Email: {BRAND.email}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
