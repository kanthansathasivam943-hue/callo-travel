import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  ShieldCheck,
  HeartHandshake,
  Compass,
  Award,
  ArrowRight,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/sri-lanka-data";
import { assetPath } from "@/lib/assets";

export const metadata: Metadata = {
  title: "About CalloTravel",
  description:
    "Learn about CALLO TRAVEL (PVT) LTD, located at No 7-3/1 E, Galle Road, Colombo - 06 — your trusted local travel partner for Sri Lanka holidays.",
};

const VALUES = [
  {
    icon: Compass,
    title: "Deep Local Expertise",
    description:
      "Based right on Galle Road in Colombo 06, our team personally inspects hotels, routes, safari camps, and highland train connections across the island.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent & Reliable",
    description:
      "Clear day-by-day itineraries with zero hidden fees, licensed chauffeur-guides, well-maintained modern vehicles, and direct accountability from arrival to departure.",
  },
  {
    icon: HeartHandshake,
    title: "Authentic Sri Lankan Warmth",
    description:
      "We pair international service standards with genuine Ayubowan hospitality—supporting local communities, family-run tea estates, and ethical wildlife tourism.",
  },
  {
    icon: Award,
    title: "Crafted Around Your Pace",
    description:
      "No rushed bus groups. Every journey moves at your rhythm—whether you want sunrise photography at Sigiriya or unhurried afternoons beside the Indian Ocean.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#0E285E] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src={assetPath("/images/tea-plantation.jpg")}
            alt="Sri Lanka emerald tea hills"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B78]">
            {COMPANY_INFO.legalName}
          </span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            Your Trusted Local Companion Across Sri Lanka
          </h1>
          <p className="mt-4 text-slate-200 max-w-2xl text-base sm:text-lg leading-relaxed">
            CalloTravel connects curious travelers from around the world with
            the authentic soul, heritage, wildlife, and tropical beauty of Sri
            Lanka.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#DE1F30]">
              Who We Are
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0E285E]">
              Rooted in Colombo, Welcoming the World
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Operating as <strong>{COMPANY_INFO.legalName}</strong> from our
              head office at <strong>{COMPANY_INFO.fullAddress}</strong>,
              CalloTravel was founded on a simple promise: exploring Sri Lanka
              should feel effortless, deeply personal, and richly rewarding.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Sri Lanka&apos;s charm lies in its contrasts—misty mountain peaks
              just hours from coral reefs, millennia-old royal palaces beside
              wild elephant corridors. Navigating seasonal monsoons, scenic train
              bookings, and hidden boutique stays takes real on-the-ground
              knowledge. That is where our team shines.
            </p>

            <div className="pt-2 p-5 rounded-2xl bg-[#EDF2FC] border border-[#1A459D]/20 flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#DE1F30] mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-[#0E285E] text-sm">
                  {COMPANY_INFO.legalName}
                </p>
                <p className="text-sm text-slate-600">
                  {COMPANY_INFO.fullAddress}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {COMPANY_INFO.hours}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src={assetPath("/images/kandy-temple.jpg")}
              alt="Kandy Lake and Temple of the Tooth"
              className="rounded-2xl w-full h-64 object-cover shadow-md"
            />
            <img
              src={assetPath("/images/mirissa-beach.jpg")}
              alt="Mirissa Coconut Tree Hill"
              className="rounded-2xl w-full h-64 object-cover shadow-md mt-8"
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#F8F7F4] py-16 lg:py-20 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#DE1F30]">
              The CalloTravel Standard
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0E285E]">
              Why Travelers Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-slate-200 p-7 flex items-start gap-5 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1A459D] text-white flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-[#0E285E]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center max-w-3xl mx-auto px-4">
        <h2 className="font-display text-3xl font-bold text-[#0E285E]">
          Let&apos;s Start Planning Your Sri Lanka Escape
        </h2>
        <p className="mt-3 text-slate-600">
          Speak directly with our Colombo travel specialists for a complimentary
          tailor-made itinerary and quote.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#DE1F30] hover:bg-[#BC1625] text-white font-bold text-sm transition-colors"
          >
            <span>Contact Our Colombo Office</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#1A459D]/30 text-[#1A459D] hover:bg-[#EDF2FC] font-bold text-sm transition-colors"
          >
            <span>View Tour Packages</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
