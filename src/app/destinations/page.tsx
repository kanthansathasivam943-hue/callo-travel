import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { DESTINATIONS } from "@/data/sri-lanka-data";
import SeasonGuide from "@/components/SeasonGuide";
import { assetPath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Sri Lanka Destinations Guide",
  description:
    "Discover Sri Lanka's top destinations with CalloTravel — Sigiriya, Ella, Yala National Park, Galle Fort, Kandy, Mirissa, Nuwara Eliya, and Colombo.",
};

export default function DestinationsPage() {
  return (
    <div className="bg-[#F8F7F4] min-h-screen">
      {/* Header */}
      <section className="bg-[#0E285E] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src={assetPath("/images/galle-coast.jpg")}
            alt="Galle Fort and southern Sri Lanka coastline"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF6B78]">
            <MapPin className="w-3.5 h-3.5" />
            Explore The Island
          </span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold">
            Sri Lanka Destinations Guide
          </h1>
          <p className="mt-4 text-slate-200 max-w-2xl text-base sm:text-lg leading-relaxed">
            Few destinations on earth pack such breathtaking diversity into one
            compact island. Explore our favorite regions, ideal travel windows,
            and must-see highlights.
          </p>
        </div>
      </section>

      {/* Destinations List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        {DESTINATIONS.map((dest, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <article
              key={dest.slug}
              id={dest.slug}
              className="scroll-mt-32 bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12"
            >
              <div
                className={`lg:col-span-5 relative min-h-[260px] ${
                  reversed ? "lg:order-2" : ""
                }`}
              >
                <img
                  src={assetPath(dest.image)}
                  alt={dest.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-[#1A459D] shadow-sm">
                  {dest.region}
                </span>
              </div>

              <div
                className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center ${
                  reversed ? "lg:order-1" : ""
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#DE1F30]">
                  {dest.tagline}
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0E285E]">
                  {dest.name}
                </h2>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  {dest.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-1.5 bg-[#EDF2FC] text-[#1A459D] px-3 py-1.5 rounded-full">
                    <Calendar className="w-3.5 h-3.5 text-[#DE1F30]" />
                    Best Time: {dest.bestMonths}
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full">
                    <Clock className="w-3.5 h-3.5 text-[#1A459D]" />
                    From Colombo: {dest.travelTimeFromColombo}
                  </span>
                </div>

                <div className="mt-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                    Must-See Highlights
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {dest.topAttractions.map((spot) => (
                      <div
                        key={spot}
                        className="flex items-center gap-2 text-sm font-medium text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#DE1F30] shrink-0" />
                        <span>{spot}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href={`/tours?q=${encodeURIComponent(dest.name.split(" ")[0])}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A459D] hover:bg-[#0E285E] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Tours Including {dest.name.split(" ")[0]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-200 hover:border-[#DE1F30] text-slate-700 hover:text-[#DE1F30] text-sm font-semibold transition-colors"
                  >
                    <span>Add to Custom Trip</span>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}

        {/* Season Guide */}
        <div className="pt-8">
          <SeasonGuide />
        </div>
      </section>
    </div>
  );
}
