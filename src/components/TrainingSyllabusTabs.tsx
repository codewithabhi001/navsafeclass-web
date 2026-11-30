"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Users, BookOpen, CalendarClock, ArrowUpRight } from "lucide-react";
import { TRAINING_COURSES } from "@/data/navsafe";

export function TrainingSyllabusTabs() {
  const [selectedId, setSelectedId] = useState<string>(TRAINING_COURSES[0].id);
  const activeCourse =
    TRAINING_COURSES.find((c) => c.id === selectedId) ?? TRAINING_COURSES[0];

  return (
    <div className="space-y-6">
      <div className="grid gap-3 md:grid-cols-3">
        {TRAINING_COURSES.map((course) => {
          const active = course.id === activeCourse.id;
          return (
            <button
              key={course.id}
              type="button"
              onClick={() => setSelectedId(course.id)}
              className={`rounded-2xl border p-5 text-left transition-all ${
                active
                  ? "border-[#0D4D56] bg-[#101D30] text-white shadow-sm"
                  : "border-[#DFE4E8] bg-white text-[#101D30] hover:border-[#0D4D56]"
              }`}
            >
              <div
                className={`font-mono text-[11px] font-semibold ${
                  active ? "text-[#F2C46D]" : "text-[#0D4D56]"
                }`}
              >
                {course.duration}
              </div>
              <div className="mt-1.5 text-base font-bold leading-snug">
                {course.title}
              </div>
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#DFE4E8] bg-white shadow-xs">
        <div className="border-b border-[#F1F4F7] bg-[#F8F9FA] px-6 py-6 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0D4D56]">
                <CalendarClock className="h-4 w-4 text-[#0D4D56]" />
                <span>
                  {activeCourse.duration} · {activeCourse.format}
                </span>
              </div>
              <h3 className="mt-2 text-2xl font-bold text-[#101D30]">
                {activeCourse.title}
              </h3>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#0D4D56] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#083B43]"
            >
              <span>Inquire / Register Seats</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#526174] sm:text-base">
            {activeCourse.summary}
          </p>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#101D30]">
              <BookOpen className="h-4 w-4 text-[#0D4D56]" />
              <span>Course Objectives</span>
            </div>
            <ul className="mt-4 space-y-3">
              {activeCourse.objectives.map((obj) => (
                <li
                  key={obj}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#526174]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D4D56]" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#DFE4E8] bg-[#F8F9FA] p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#101D30]">
              <Users className="h-4 w-4 text-[#0D4D56]" />
              <span>Target Audience</span>
            </div>
            <ul className="mt-4 space-y-3">
              {activeCourse.audience.map((person) => (
                <li
                  key={person}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#101D30]"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0D4D56]" />
                  <span>{person}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
