"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import {
  TOUR_CATEGORIES,
  TOUR_PACKAGES,
  type TourCategory,
} from "@/data/sri-lanka-data";
import TourCard from "./TourCard";

interface ToursExplorerProps {
  initialCategory?: TourCategory;
  initialQuery?: string;
  readUrlParams?: boolean;
  showSearch?: boolean;
  limit?: number;
}

export default function ToursExplorer({
  initialCategory = "All",
  initialQuery = "",
  readUrlParams = false,
  showSearch = true,
  limit,
}: ToursExplorerProps) {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] =
    useState<TourCategory>(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [maxDays, setMaxDays] = useState<string>("all");

  useEffect(() => {
    if (!readUrlParams) return;
    const urlQuery = searchParams.get("q") || "";
    const urlCategory = searchParams.get("category") || "All";
    if (urlQuery) setQuery(urlQuery);
    if (TOUR_CATEGORIES.includes(urlCategory as TourCategory)) {
      setSelectedCategory(urlCategory as TourCategory);
    }
  }, [readUrlParams, searchParams]);

  const filteredTours = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = TOUR_PACKAGES.filter((tour) => {
      const matchesCat =
        selectedCategory === "All" || tour.category === selectedCategory;
      const matchesDays =
        maxDays === "all" ||
        (maxDays === "short" && tour.days <= 6) ||
        (maxDays === "medium" && tour.days >= 7 && tour.days <= 8) ||
        (maxDays === "long" && tour.days >= 9);
      const matchesQuery =
        !q ||
        tour.title.toLowerCase().includes(q) ||
        tour.summary.toLowerCase().includes(q) ||
        tour.route.some((r) => r.toLowerCase().includes(q)) ||
        tour.category.toLowerCase().includes(q);
      return matchesCat && matchesDays && matchesQuery;
    });
    return limit ? list.slice(0, limit) : list;
  }, [selectedCategory, query, maxDays, limit]);

  return (
    <div className="space-y-8">
      {/* Category Pills & Optional Search */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {TOUR_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#1A459D] text-white shadow-sm shadow-[#1A459D]/25"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-[#1A459D]/40 hover:text-[#1A459D]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {showSearch && (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
            <div className="sm:col-span-8 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by destination (e.g. Ella, Sigiriya, Yala, Galle)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A459D]/30 focus:border-[#1A459D]"
              />
            </div>
            <div className="sm:col-span-4 relative flex items-center">
              <SlidersHorizontal className="w-4 h-4 text-[#1A459D] absolute left-3.5 pointer-events-none" />
              <select
                value={maxDays}
                onChange={(e) => setMaxDays(e.target.value)}
                aria-label="Filter by trip duration"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1A459D]/30 focus:border-[#1A459D]"
              >
                <option value="all">Any Duration</option>
                <option value="short">5 – 6 Days (Short Escape)</option>
                <option value="medium">7 – 8 Days (Week Explorer)</option>
                <option value="long">9+ Days (Grand Tour)</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Results Grid */}
      {filteredTours.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredTours.map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-300">
          <p className="text-lg font-bold text-[#0E285E]">
            No matching tour packages found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your filter—or let our Colombo specialists craft a 100%
            custom Sri Lanka itinerary.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
              setMaxDays("all");
            }}
            className="mt-4 px-5 py-2.5 rounded-full bg-[#1A459D] text-white text-sm font-semibold hover:bg-[#0E285E] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
