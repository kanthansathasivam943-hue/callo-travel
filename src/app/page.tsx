import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  Plane,
  ShieldCheck,
  Car,
  Compass,
  Headphones,
  MapPin,
  Star,
  Calendar,
} from "lucide-react";
import {
  COMPANY_INFO,
  DESTINATIONS,
  EXPERIENCES,
  TESTIMONIALS,
} from "@/data/sri-lanka-data";
import HeroSearchBar from "@/components/HeroSearchBar";
import ToursExplorer from "@/components/ToursExplorer";
import SeasonGuide from "@/components/SeasonGuide";
import { assetPath } from "@/lib/assets";

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Colombo-Based Specialists",
    description:
      "Operated directly from our Galle Road, Colombo 06 office with verified local partnerships.",
  },
  {
    icon: Car,
    title: "Private Chauffeur-Guides",
    description:
      "Travel comfortably in modern air-conditioned vehicles with fluent English-speaking local guides.",
  },
  {
    icon: Compass,
    title: "100% Tailor-Made Routes",
    description:
      "Every itinerary adapts to your arrival date, travel pace, hotel tier, and wishlist.",
  },
  {
    icon: Headphones,
    title: "24/7 Island-Wide Care",
    description:
      "From airport meet-and-greet at CMB to hotel check-ins and train seats, we are always one call away.",
  },
];

export default function HomePage() {
  const featuredDestinations = DESTINATIONS.filter((d) => d.featured);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#091B42]">
        <div className="absolute inset-0">
          <img
            src={assetPath("/images/hero-sigiriya.jpg")}
            alt="Golden sunrise over Sigiriya Lion Rock in Sri Lanka"
            className="w-full h-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091B42]/95 via-[#0E285E]/80 to-[#091B42]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091B42] via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-wide mb-6">
              <Plane className="w-3.5 h-3.5 text-[#DE1F30]" />
              <span>AYUBOWAN &bull; SRI LANKA TRAVEL SPECIALISTS</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-tight">
              Discover the Pearl of the Indian Ocean,{" "}
              <span className="text-[#FF6B78] italic">Crafted Your Way.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              From ancient sky fortresses in Sigiriya and scenic blue-train rides
              through misty Ceylon tea hills to leopard safaris in Yala and
              golden southern beaches—CalloTravel designs seamless, unforgettable
              Sri Lanka journeys.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#DE1F30] hover:bg-[#BC1625] text-white font-bold text-sm shadow-lg shadow-[#DE1F30]/30 transition-all hover:-translate-y-0.5"
              >
                <span>Design My Sri Lanka Trip</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tours"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-sm transition-all"
              >
                <span>Browse Tour Packages</span>
              </Link>
            </div>
          </div>

          {/* Floating Hero Trip Search */}
          <div className="mt-12 max-w-4xl">
            <HeroSearchBar />
          </div>

          {/* Quick highlights strip */}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-200/90 font-medium">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#DE1F30]" />
              Private Airport-to-Airport Touring
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#DE1F30]" />
              Handpicked Boutique Hotels & Tea Bungalows
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#DE1F30]" />
              Head Office: Galle Road, Colombo 06
            </span>
          </div>
        </div>
      </section>

      {/* WHY CALLOTRAVEL TRUST PILLARS */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#F8F9FC] border border-slate-200/70 hover:border-[#1A459D]/30 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#1A459D] text-white flex items-center justify-center shadow-sm shadow-[#1A459D]/20 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-bold text-[#0E285E] text-base">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SIGNATURE TOUR PACKAGES */}
      <section className="py-20 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#DE1F30]">
                <Plane className="w-3.5 h-3.5" />
                Curated Itineraries
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0E285E]">
                Signature Sri Lanka Tour Packages
              </h2>
              <p className="mt-2 text-slate-600 max-w-2xl">
                Every route below can be booked as-is or customized to your
                dates, pace, and hotel preferences by our Colombo travel desk.
              </p>
            </div>
            <Link
              href="/tours"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1A459D] hover:text-[#DE1F30] transition-colors shrink-0"
            >
              <span>View All Tour Packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <Suspense fallback={null}>
            <ToursExplorer showSearch={false} />
          </Suspense>
        </div>
      </section>

      {/* EXPLORE DESTINATIONS BENTO SHOWCASE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#DE1F30]">
                <MapPin className="w-3.5 h-3.5" />
                Island Regions
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0E285E]">
                Iconic Sri Lanka Destinations
              </h2>
              <p className="mt-2 text-slate-600 max-w-2xl">
                Eight UNESCO World Heritage Sites, misty tea peaks, wildlife
                national parks, and palm-fringed beaches—all within a few hours
                of each other.
              </p>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#1A459D]/25 text-sm font-bold text-[#1A459D] hover:bg-[#1A459D] hover:text-white transition-colors shrink-0"
            >
              <span>Explore Destination Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDestinations.map((dest, idx) => {
              const isWide = idx === 0 || idx === 6;
              return (
                <Link
                  key={dest.slug}
                  href={`/destinations#${dest.slug}`}
                  className={`group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-[280px] sm:h-[310px] ${
                    isWide ? "md:col-span-2" : ""
                  }`}
                >
                  <img
                    src={assetPath(dest.image)}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091B42]/90 via-[#091B42]/25 to-transparent" />

                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-[#1A459D]">
                      {dest.region}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <div className="flex items-center gap-2 text-xs text-slate-200 mb-1">
                      <Calendar className="w-3.5 h-3.5 text-[#DE1F30]" />
                      <span>Best: {dest.bestMonths}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold leading-tight">
                      {dest.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-200 line-clamp-1">
                      {dest.tagline}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CURATED EXPERIENCES */}
      <section className="py-20 bg-[#EDF2FC]/55 border-y border-[#1A459D]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#DE1F30]">
              Unforgettable Moments
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0E285E]">
              Experiences That Define Sri Lanka
            </h2>
            <p className="mt-2 text-slate-600">
              We go beyond sightseeing—connecting you with local tea planters,
              wildlife trackers, heritage storytellers, and warm island
              hospitality.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.title}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={assetPath(exp.image)}
                    alt={exp.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#DE1F30]">
                    {exp.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0E285E]">
                    {exp.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {exp.description}
                  </p>
                  <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-[#1A459D] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#DE1F30] shrink-0" />
                    <span>{exp.location}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE SEASON GUIDE */}
      <section className="py-20 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SeasonGuide />
        </div>
      </section>

      {/* TESTIMONIALS IN BRAND NAVY */}
      <section className="py-20 bg-[#0E285E] text-white relative overflow-hidden">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#1A459D]/40 blur-3xl pointer-events-none" />
        <div className="absolute -left-24 -bottom-24 w-96 h-96 rounded-full bg-[#DE1F30]/15 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B78]">
              Traveler Stories
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              Trusted by Explorers Worldwide
            </h2>
            <p className="mt-2 text-slate-300">
              Warm Sri Lankan hospitality backed by reliable local logistics from
              our Colombo 06 operations team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <div
                key={review.name}
                className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-100 leading-relaxed italic">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/15">
                  <p className="font-bold text-white text-sm">{review.name}</p>
                  <p className="text-xs text-slate-300">
                    {review.origin} &bull; {review.tour}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#1A459D] to-[#091B42] p-8 sm:p-12 lg:p-14 text-white shadow-2xl shadow-[#1A459D]/20 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[#DE1F30]/15 skew-x-[-18deg] translate-x-16 pointer-events-none" />

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <span className="inline-block px-3 py-1 rounded-full bg-[#DE1F30] text-white text-xs font-bold uppercase tracking-wider mb-4">
                  Free Tailor-Made Proposal
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                  Ready to Plan Your Dream Sri Lanka Journey?
                </h2>
                <p className="mt-3 text-slate-200 text-sm sm:text-base leading-relaxed">
                  Share your travel dates and wish list with{" "}
                  <strong className="text-white">{COMPANY_INFO.legalName}</strong>{" "}
                  at {COMPANY_INFO.fullAddress}. We&apos;ll send a bespoke
                  day-by-day itinerary with transparent pricing.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#DE1F30] hover:bg-[#BC1625] text-white font-bold text-sm shadow-lg transition-all"
                >
                  <span>Start Planning Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/tours"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-all"
                >
                  <span>Compare Tour Packages</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
