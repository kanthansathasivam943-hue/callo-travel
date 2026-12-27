import Link from "next/link";
import { Clock, MapPin, ArrowRight, Sparkles } from "lucide-react";
import type { TourPackage } from "@/data/sri-lanka-data";
import { assetPath } from "@/lib/assets";

interface TourCardProps {
  tour: TourPackage;
}

export default function TourCard({ tour }: TourCardProps) {
  return (
    <article className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#1A459D]/10 transition-all duration-300 flex flex-col">
      {/* Image */}
      <Link
        href={`/tours/${tour.slug}`}
        className="relative aspect-[16/10] overflow-hidden bg-slate-100 block"
      >
        <img
          src={assetPath(tour.image)}
          alt={tour.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#091B42]/70 via-transparent to-transparent" />

        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-[#1A459D] shadow-sm">
            {tour.category}
          </span>
          {tour.badge && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#DE1F30] text-white shadow-sm">
              <Sparkles className="w-3 h-3" />
              {tour.badge}
            </span>
          )}
        </div>

        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-white text-xs font-medium">
          <span className="inline-flex items-center gap-1.5 bg-[#091B42]/75 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5 text-[#DE1F30]" />
            {tour.duration}
          </span>
          <span className="bg-[#091B42]/75 backdrop-blur-sm px-2.5 py-1 rounded-full">
            {tour.route.length} Stops
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-2">
          <MapPin className="w-3.5 h-3.5 text-[#DE1F30] shrink-0" />
          <span className="truncate">{tour.route.join(" → ")}</span>
        </div>

        <Link href={`/tours/${tour.slug}`}>
          <h3 className="font-display text-xl font-bold text-[#0E285E] group-hover:text-[#1A459D] transition-colors leading-snug">
            {tour.title}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {tour.summary}
        </p>

        {/* Bottom Price + CTA */}
        <div className="mt-auto pt-5 mt-5 border-t border-slate-100 flex items-end justify-between gap-4">
          <div>
            <span className="block text-[11px] uppercase tracking-wider font-semibold text-slate-400">
              Starting from
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-[#1A459D]">
                ${tour.priceFrom.toLocaleString()}
              </span>
              <span className="text-xs text-slate-500">/ person</span>
            </div>
          </div>

          <Link
            href={`/tours/${tour.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#EDF2FC] text-[#1A459D] group-hover:bg-[#DE1F30] group-hover:text-white text-sm font-semibold transition-colors"
          >
            <span>Explore</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
