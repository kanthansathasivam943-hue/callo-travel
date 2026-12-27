import Link from "next/link";
import { MapPin, Clock, Mail, Compass, ArrowRight, ShieldCheck } from "lucide-react";
import { COMPANY_INFO, TOUR_PACKAGES } from "@/data/sri-lanka-data";
import { assetPath } from "@/lib/assets";

export default function Footer() {
  return (
    <footer className="bg-[#091B42] text-slate-200 border-t-4 border-[#DE1F30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block bg-white px-4 py-2.5 rounded-2xl shadow-md"
              aria-label="CalloTravel"
            >
              <img
                src={assetPath("/images/callotravel-logo.png")}
                alt="CalloTravel Logo"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              Tailor-made journeys across the Pearl of the Indian Ocean. Crafted
              by dedicated Colombo travel specialists who know every scenic rail
              bend, hidden cove, and wildlife trail in Sri Lanka.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-white/10 border border-white/15 px-3.5 py-2 rounded-full">
              <ShieldCheck className="w-4 h-4 text-[#DE1F30]" />
              <span>{COMPANY_INFO.legalName}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Sri Lanka Destinations
                </Link>
              </li>
              <li>
                <Link
                  href="/tours"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  About CalloTravel
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Custom Trip Planner
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tours */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Signature Journeys
            </h3>
            <ul className="space-y-2.5 text-sm">
              {TOUR_PACKAGES.slice(0, 5).map((tour) => (
                <li key={tour.slug}>
                  <Link
                    href={`/tours/${tour.slug}`}
                    className="text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#DE1F30] shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      {tour.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colombo Office Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Colombo Head Office
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#DE1F30] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-white">{COMPANY_INFO.legalName}</p>
                  <p>{COMPANY_INFO.addressLine1},</p>
                  <p>{COMPANY_INFO.addressLine2}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#DE1F30] mt-0.5 shrink-0" />
                <div>
                  <p>{COMPANY_INFO.hours}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {COMPANY_INFO.supportNote}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#DE1F30] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <Link
              href="/contact"
              className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white bg-[#DE1F30] hover:bg-[#BC1625] px-4 py-2.5 rounded-full transition-colors"
            >
              <span>Request a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights
            reserved.
          </p>
          <p className="text-slate-400">
            Curated Sri Lanka Holidays &bull; Colombo 06, Sri Lanka
          </p>
        </div>
      </div>
    </footer>
  );
}
