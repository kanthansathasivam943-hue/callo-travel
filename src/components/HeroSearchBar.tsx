"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { MapPin, Compass, Search } from "lucide-react";
import { TOUR_CATEGORIES } from "@/data/sri-lanka-data";

export default function HeroSearchBar() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [category, setCategory] = useState("All");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination.trim()) params.set("q", destination.trim());
    if (category !== "All") params.set("category", category);
    const qs = params.toString();
    router.push(qs ? `/tours?${qs}` : "/tours");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/95 backdrop-blur-md p-3 sm:p-3.5 rounded-2xl shadow-2xl shadow-[#091B42]/30 border border-white/60 grid grid-cols-1 md:grid-cols-12 gap-3"
    >
      <div className="md:col-span-5 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
        <MapPin className="w-5 h-5 text-[#DE1F30] shrink-0" />
        <div className="flex-1 min-w-0">
          <label
            htmlFor="hero-destination"
            className="block text-[10px] font-bold uppercase tracking-wider text-slate-400"
          >
            Where in Sri Lanka?
          </label>
          <input
            id="hero-destination"
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Sigiriya, Ella, Yala, Galle..."
            className="w-full bg-transparent text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="md:col-span-4 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
        <Compass className="w-5 h-5 text-[#1A459D] shrink-0" />
        <div className="flex-1 min-w-0">
          <label
            htmlFor="hero-style"
            className="block text-[10px] font-bold uppercase tracking-wider text-slate-400"
          >
            Travel Style
          </label>
          <select
            id="hero-style"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer"
          >
            {TOUR_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "All" ? "All Travel Styles" : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="md:col-span-3">
        <button
          type="submit"
          className="w-full h-full min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#DE1F30] hover:bg-[#BC1625] text-white font-bold text-sm shadow-md shadow-[#DE1F30]/25 transition-all cursor-pointer"
        >
          <Search className="w-4 h-4" />
          <span>Find Tours</span>
        </button>
      </div>
    </form>
  );
}
