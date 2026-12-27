import type { Metadata } from "next";
import { MapPin, Clock, Mail, Building2, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/sri-lanka-data";
import TripPlannerForm from "@/components/TripPlannerForm";

export const metadata: Metadata = {
  title: "Contact & Custom Trip Planner",
  description:
    "Plan your tailor-made Sri Lanka holiday with CALLO TRAVEL (PVT) LTD, No 7-3/1 E, Galle Road, Colombo - 06.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F8F7F4] min-h-screen">
      {/* Header */}
      <section className="bg-[#0E285E] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B78]">
            Tailor-Made Sri Lanka Holidays
          </span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold">
            Plan Your Sri Lanka Journey
          </h1>
          <p className="mt-4 text-slate-200 max-w-2xl text-base sm:text-lg leading-relaxed">
            Tell us when you&apos;d like to visit and what inspires you. Our
            Colombo 06 travel specialists will prepare a bespoke day-by-day
            itinerary with transparent pricing within 12 hours.
          </p>
        </div>
      </section>

      {/* Main Form + Colombo Office Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Trip Builder Form */}
          <div className="lg:col-span-7 xl:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E285E]">
              Custom Trip Inquiry
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 mb-7">
              Share your preferences below—no obligation and zero planning fees.
            </p>
            <TripPlannerForm />
          </div>

          {/* Colombo Office Details & Map */}
          <aside className="lg:col-span-5 xl:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDF2FC] text-[#1A459D] text-xs font-bold">
                <Building2 className="w-3.5 h-3.5 text-[#DE1F30]" />
                <span>Head Office &bull; Sri Lanka</span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-[#0E285E]">
                  {COMPANY_INFO.legalName}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Official Travel Operations Desk
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-slate-100 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#DE1F30] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Office Address</p>
                    <p className="text-slate-600">
                      {COMPANY_INFO.addressLine1},<br />
                      {COMPANY_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#1A459D] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Office Hours</p>
                    <p className="text-slate-600">{COMPANY_INFO.hours}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {COMPANY_INFO.supportNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#1A459D] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Email Desk</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[#1A459D] font-medium hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FEF1F2] border border-[#DE1F30]/15 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#DE1F30] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 leading-relaxed">
                  Walk-in travel consultations welcome at our Galle Road,
                  Colombo 06 office. Airport transfers from Bandaranaike
                  International Airport (CMB) available 24/7.
                </p>
              </div>
            </div>

            {/* Embedded Colombo 06 Map */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0E285E]">
                  Galle Road, Colombo 06
                </span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Galle+Road+Colombo+06+Sri+Lanka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#DE1F30] hover:underline"
                >
                  Open in Maps
                </a>
              </div>
              <iframe
                title="CALLO TRAVEL (PVT) LTD - Galle Road, Colombo 06"
                src="https://www.google.com/maps?q=Galle%20Road,%20Colombo%2006,%20Sri%20Lanka&output=embed"
                className="w-full h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
