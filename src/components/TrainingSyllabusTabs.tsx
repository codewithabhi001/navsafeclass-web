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
              className={`rounded-xl border p-5 text-left transition-all ${
                active
                  ? "border-[#1b4d89] bg-[#0f2138] text-white shadow-sm"
                  : "border-[#cfd9e6] bg-white text-[#0f2138] hover:border-[#1b4d89]"
              }`}
            >
              <div
                className={`font-mono text-[11px] font-semibold ${
                  active ? "text-[#93c5fd]" : "text-[#1b4d89]"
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

      <div className="overflow-hidden rounded-xl border border-[#cfd9e6] bg-white shadow-xs">
        <div className="border-b border-[#e9eff6] bg-[#f3f6fa] px-6 py-6 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#1b4d89]">
                <CalendarClock className="h-4 w-4 text-[#1b4d89]" />
                <span>
                  {activeCourse.duration} · {activeCourse.format}
                </span>
              </div>
              <h3 className="mt-2 text-2xl font-bold text-[#0f2138]">
                {activeCourse.title}
              </h3>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#1b4d89] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563a6]"
            >
              <span>Inquire / Register Seats</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#3b4f69] sm:text-base">
            {activeCourse.summary}
          </p>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0f2138]">
              <BookOpen className="h-4 w-4 text-[#1b4d89]" />
              <span>Course Objectives</span>
            </div>
            <ul className="mt-4 space-y-3">
              {activeCourse.objectives.map((obj) => (
                <li
                  key={obj}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3b4f69]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1b4d89]" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#cfd9e6] bg-[#f3f6fa] p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0f2138]">
              <Users className="h-4 w-4 text-[#1b4d89]" />
              <span>Target Audience</span>
            </div>
            <ul className="mt-4 space-y-3">
              {activeCourse.audience.map((person) => (
                <li
                  key={person}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#0f2138]"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#1b4d89]" />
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
