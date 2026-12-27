import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  Calendar,
  MapPin,
  CheckCircle2,
  XCircle,
  Sparkles,
} from "lucide-react";
import { TOUR_PACKAGES } from "@/data/sri-lanka-data";
import TripPlannerForm from "@/components/TripPlannerForm";
import { assetPath } from "@/lib/assets";

interface TourDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return TOUR_PACKAGES.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({
  params,
}: TourDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = TOUR_PACKAGES.find((t) => t.slug === slug);
  if (!tour) return { title: "Tour Not Found" };
  return {
    title: tour.title,
    description: tour.summary,
  };
}

export default async function TourDetailPage({ params }: TourDetailPageProps) {
  const { slug } = await params;
  const tour = TOUR_PACKAGES.find((t) => t.slug === slug);
  if (!tour) notFound();

  return (
    <div className="bg-[#F8F7F4] min-h-screen">
      {/* Banner */}
      <section className="relative bg-[#091B42] text-white">
        <div className="absolute inset-0">
          <img
            src={assetPath(tour.image)}
            alt={tour.title}
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091B42] via-[#091B42]/70 to-[#091B42]/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 hover:text-white mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Tour Packages</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white text-[#1A459D]">
              {tour.category}
            </span>
            {tour.badge && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#DE1F30] text-white">
                <Sparkles className="w-3 h-3" />
                {tour.badge}
              </span>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold max-w-4xl leading-tight">
            {tour.title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-200 max-w-2xl">
            {tour.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium text-slate-100">
            <div className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#DE1F30]" />
              <span>{tour.duration}</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#DE1F30]" />
              <span>Best Season: {tour.bestSeason}</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#DE1F30]" />
              <span>{tour.route.join(" → ")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Overview + Itinerary + Inclusions */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            {/* Overview & Highlights */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-[#0E285E]">
                Journey Overview
              </h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                {tour.summary}
              </p>

              <h3 className="mt-7 text-sm font-bold uppercase tracking-wider text-[#1A459D]">
                Trip Highlights
              </h3>
              <ul className="mt-3 space-y-2.5">
                {tour.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#DE1F30] mt-0.5 shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Day-by-Day Itinerary */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-[#0E285E] mb-6">
                Day-by-Day Itinerary
              </h2>
              <div className="space-y-6">
                {tour.itinerary.map((step) => (
                  <div
                    key={step.day}
                    className="relative pl-12 pb-6 border-l-2 border-[#EDF2FC] last:pb-0 last:border-l-transparent"
                  >
                    <div className="absolute -left-[19px] top-0 w-9 h-9 rounded-full bg-[#1A459D] text-white font-bold text-xs flex items-center justify-center shadow-sm">
                      D{step.day}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#DE1F30]">
                      Day {step.day} &bull; {step.location}
                    </span>
                    <h3 className="mt-0.5 font-bold text-lg text-[#0E285E]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h3 className="font-bold text-[#0E285E] text-lg mb-4">
                  What&apos;s Included
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {tour.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h3 className="font-bold text-[#0E285E] text-lg mb-4">
                  Not Included
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  {tour.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Price + Inquiry Form */}
          <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
              <div className="bg-[#1A459D] text-white p-6">
                <span className="text-xs uppercase tracking-wider font-semibold text-white/80">
                  Private Guided Package From
                </span>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold">
                    ${tour.priceFrom.toLocaleString()}
                  </span>
                  <span className="text-sm text-white/80">per person</span>
                </div>
                <p className="mt-2 text-xs text-white/80">
                  Fully customizable dates, hotels &amp; private pace.
                </p>
              </div>
              <div className="p-6">
                <TripPlannerForm defaultTour={tour.title} compact={true} />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
