"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, MapPin, ArrowUpRight } from "lucide-react";
import { assetPath } from "@/lib/assets";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/tours", label: "Tour Packages" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_2px_16px_rgba(14,40,94,0.05)]">
      {/* Top thin brand strip */}
      <div className="bg-[#0E285E] text-white/90 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#DE1F30] shrink-0" />
            <span className="truncate">
              CALLO TRAVEL (PVT) LTD &bull; No 7-3/1 E, Galle Road, Colombo - 06
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 shrink-0 text-white/80">
            <span>Licensed Sri Lanka Travel Specialists</span>
            <span className="h-3 w-px bg-white/25" />
            <Link
              href="/contact"
              className="font-semibold text-white hover:text-[#DE1F30] transition-colors"
            >
              24/7 Trip Concierge
            </Link>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 group focus:outline-none"
          aria-label="CalloTravel Home"
        >
          <img
            src={assetPath("/images/callotravel-logo.png")}
            alt="CalloTravel Logo"
            className="h-11 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  active
                    ? "text-[#1A459D] bg-[#EDF2FC]"
                    : "text-slate-700 hover:text-[#1A459D] hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DE1F30] hover:bg-[#BC1625] text-white text-sm font-semibold shadow-sm shadow-[#DE1F30]/25 transition-all hover:-translate-y-0.5"
          >
            <span>Plan Your Trip</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl text-[#1A459D] hover:bg-[#EDF2FC] transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                    active
                      ? "text-[#1A459D] bg-[#EDF2FC]"
                      : "text-slate-700 hover:bg-slate-50 hover:text-[#1A459D]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#DE1F30] hover:bg-[#BC1625] text-white font-semibold"
            >
              <span>Plan Your Sri Lanka Trip</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
