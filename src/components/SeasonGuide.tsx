"use client";

import { useState } from "react";
import { Sun, CheckCircle2, Calendar } from "lucide-react";
import { SEASON_GUIDE } from "@/data/sri-lanka-data";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function SeasonGuide() {
  const [selectedMonth, setSelectedMonth] = useState<number>(1); // Default Jan

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-100">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#DE1F30]">
            <Calendar className="w-3.5 h-3.5" />
            Year-Round Island Guide
          </span>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0E285E]">
            When Is the Best Time to Visit Sri Lanka?
          </h3>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            Because Sri Lanka has two distinct monsoon seasons, sunny skies are
            always waiting on one side of the island. Select your travel month
            to see the prime regions.
          </p>
        </div>

        {/* Month selector */}
        <div className="flex flex-wrap gap-1.5">
          {MONTHS.map((label, idx) => {
            const monthNum = idx + 1;
            const active = selectedMonth === monthNum;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setSelectedMonth(monthNum)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-[#DE1F30] text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-[#EDF2FC] hover:text-[#1A459D]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Regions Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        {SEASON_GUIDE.map((item) => {
          const isOptimal = item.months.includes(selectedMonth);
          return (
            <div
              key={item.region}
              className={`rounded-2xl p-5 border transition-all ${
                isOptimal
                  ? "bg-[#EDF2FC]/65 border-[#1A459D]/30 shadow-sm"
                  : "bg-slate-50/70 border-slate-200/80 opacity-85"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-bold text-[#0E285E] text-lg">
                    {item.region}
                  </h4>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">
                    {item.highlights}
                  </p>
                </div>
                {isOptimal ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#1A459D] text-white shrink-0">
                    <Sun className="w-3.5 h-3.5 text-amber-300" />
                    Ideal in {MONTHS[selectedMonth - 1]}
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-200/80 text-slate-600 shrink-0">
                    Peak: {item.bestMonths}
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {item.summary}
              </p>

              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#1A459D]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#DE1F30]" />
                <span>Best Window: {item.bestMonths}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
