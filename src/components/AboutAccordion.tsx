"use client";

import React, { useState } from "react";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import { ABOUT_ACCORDION_ITEMS } from "@/data/navsafe";

export function AboutAccordion() {
  const [openId, setOpenId] = useState<string>(ABOUT_ACCORDION_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <div className="space-y-3">
      {ABOUT_ACCORDION_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`overflow-hidden rounded-2xl border transition-all ${
              isOpen
                ? "border-[#0D4D56] bg-white shadow-sm"
                : "border-[#DFE4E8] bg-white hover:border-[#101D30]/40"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="text-base font-bold text-[#101D30] sm:text-lg">
                {item.title}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#0D4D56] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="border-t border-[#F1F4F7] bg-[#F8F9FA]/60 px-6 pb-6 pt-5">
                <p className="text-sm font-medium leading-relaxed text-[#101D30] sm:text-base">
                  {item.lead}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#526174]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D4D56]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
