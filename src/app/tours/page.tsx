import type { Metadata } from "next";
import Link from "next/link";
import { Plane, ArrowRight } from "lucide-react";
import ToursExplorer from "@/components/ToursExplorer";
import { TOUR_CATEGORIES, type TourCategory } from "@/data/sri-lanka-data";

export const metadata: Metadata = {
  title: "Sri Lanka Tour Packages",
  description:
    "Explore curated Sri Lanka tour packages from CalloTravel — cultural circuits, hill-country blue train escapes, Yala wildlife safaris, and luxury southern coast holidays.",
};

interface ToursPageProps {
  searchParams: Promise<{ q?: string; category?: string }>;
}

export default async function ToursPage({ searchParams }: ToursPageProps) {
  const params = await searchParams;
  const rawCategory = params.category || "All";
  const initialCategory: TourCategory = TOUR_CATEGORIES.includes(
    rawCategory as TourCategory
  )
    ? (rawCategory as TourCategory)
    : "All";
  const initialQuery = params.q || "";

  return (
    <div className="bg-[#F8F7F4] min-h-screen">
      {/* Page Hero */}
      <section className="bg-[#0E285E] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/ella-train.jpg"
            alt="Sri Lanka highland railway"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF6B78]">
            <Plane className="w-3.5 h-3.5" />
            CalloTravel Sri Lanka Collection
          </span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold">
            Curated Sri Lanka Tour Packages
          </h1>
          <p className="mt-4 text-slate-200 max-w-2xl text-base sm:text-lg leading-relaxed">
            Private chauffeur-driven holidays thoughtfully paced across Sri
            Lanka&apos;s cultural cities, misty tea hills, wildlife parks, and
            tropical coastlines. Every package is 100% customizable.
          </p>
        </div>
      </section>

      {/* Filterable Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <ToursExplorer
          initialCategory={initialCategory}
          initialQuery={initialQuery}
          showSearch={true}
        />

        {/* Custom Banner */}
        <div className="mt-16 rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E285E]">
              Want Something Completely Bespoke?
            </h2>
            <p className="mt-2 text-slate-600 max-w-xl text-sm sm:text-base">
              Combine destinations, adjust hotel categories, or add Maldives
              connections—our Colombo 06 specialists build custom Sri Lanka
              itineraries from scratch.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#DE1F30] hover:bg-[#BC1625] text-white font-bold text-sm shrink-0 transition-colors"
          >
            <span>Build Custom Itinerary</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
