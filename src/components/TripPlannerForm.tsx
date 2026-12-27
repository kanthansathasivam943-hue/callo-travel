"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send, Loader2, Sparkles } from "lucide-react";

const INTEREST_OPTIONS = [
  "Ancient Culture & Sigiriya",
  "Tea Country & Scenic Train",
  "Leopard & Elephant Safaris",
  "Southern Beaches & Surfing",
  "Honeymoon & Luxury Villas",
  "Ayurveda & Wellness",
  "Sri Lankan Food & Spice Trails",
];

interface TripPlannerFormProps {
  defaultTour?: string;
  compact?: boolean;
}

export default function TripPlannerForm({
  defaultTour = "",
  compact = false,
}: TripPlannerFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [duration, setDuration] = useState("7-10 Days");
  const [travelers, setTravelers] = useState("2 Adults");
  const [hotelTier, setHotelTier] = useState("4-Star Boutique");
  const [interests, setInterests] = useState<string[]>(
    defaultTour ? [] : ["Ancient Culture & Sigiriya", "Tea Country & Scenic Train"]
  );
  const [notes, setNotes] = useState(
    defaultTour ? `I am interested in the "${defaultTour}" itinerary.` : ""
  );

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          country,
          travelDate,
          duration,
          travelers,
          hotelTier,
          interests,
          tourPackage: defaultTour || "Tailor-Made Sri Lanka Journey",
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit your inquiry right now.");
      }
      setConfirmation({
        referenceId: data.referenceId,
        message: data.message,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="bg-[#EDF2FC] border border-[#1A459D]/25 rounded-2xl p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#1A459D] text-white flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#0E285E]">
          Ayubowan! Your Inquiry Is Confirmed
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          {confirmation.message}
        </p>
        <div className="inline-block bg-white border border-[#1A459D]/20 px-5 py-2.5 rounded-xl">
          <span className="text-xs uppercase tracking-wider font-semibold text-slate-400 block">
            CalloTravel Reference ID
          </span>
          <span className="text-lg font-extrabold text-[#DE1F30] tracking-wide">
            {confirmation.referenceId}
          </span>
        </div>
        <div>
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setFullName("");
              setEmail("");
              setPhone("");
              setNotes("");
            }}
            className="mt-2 text-sm font-semibold text-[#1A459D] hover:underline cursor-pointer"
          >
            Submit another trip request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "space-y-3.5" : "space-y-5"}>
      {defaultTour && (
        <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#EDF2FC] border border-[#1A459D]/20 text-xs sm:text-sm font-semibold text-[#1A459D]">
          <Sparkles className="w-4 h-4 text-[#DE1F30] shrink-0" />
          <span className="truncate">Selected Package: {defaultTour}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Sarah Fernando"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A459D]/25 focus:border-[#1A459D]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A459D]/25 focus:border-[#1A459D]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            WhatsApp / Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+44 / +94 ..."
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A459D]/25 focus:border-[#1A459D]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Country of Residence
          </label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="e.g. United Kingdom, Australia"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A459D]/25 focus:border-[#1A459D]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Preferred Arrival Date
          </label>
          <input
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A459D]/25 focus:border-[#1A459D]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Trip Duration
          </label>
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A459D]/25 focus:border-[#1A459D]"
          >
            <option>4 – 6 Days</option>
            <option>7 – 10 Days</option>
            <option>11 – 14 Days</option>
            <option>15+ Days (Full Island)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Travelers
          </label>
          <select
            value={travelers}
            onChange={(e) => setTravelers(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A459D]/25 focus:border-[#1A459D]"
          >
            <option>Solo Traveler</option>
            <option>2 Adults (Couple)</option>
            <option>Family (3 – 5 Guests)</option>
            <option>Small Group (6+ Guests)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Preferred Stay Style
          </label>
          <select
            value={hotelTier}
            onChange={(e) => setHotelTier(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A459D]/25 focus:border-[#1A459D]"
          >
            <option>3-Star Comfort & Homestays</option>
            <option>4-Star Boutique</option>
            <option>5-Star Luxury & Private Villas</option>
          </select>
        </div>
      </div>

      {!compact && (
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
            What Would You Love to Experience in Sri Lanka?
          </label>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((item) => {
              const selected = interests.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleInterest(item)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    selected
                      ? "bg-[#1A459D] text-white border-[#1A459D]"
                      : "bg-white text-slate-600 border-slate-200 hover:border-[#1A459D]/40"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
          Special Requests or Must-See Places
        </label>
        <textarea
          rows={compact ? 2 : 4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us about your pace, dietary needs, celebration, or dream destinations..."
          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A459D]/25 focus:border-[#1A459D]"
        />
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-[#FEF1F2] border border-[#DE1F30]/30 text-sm font-medium text-[#DE1F30]">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#DE1F30] hover:bg-[#BC1625] disabled:opacity-60 text-white font-bold text-sm shadow-md shadow-[#DE1F30]/20 transition-all cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending to Colombo Desk...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Request Free Custom Itinerary</span>
          </>
        )}
      </button>

      <p className="text-[11px] text-center text-slate-500">
        Handled directly by CALLO TRAVEL (PVT) LTD, Colombo 06. Zero booking fees
        for custom itinerary proposals.
      </p>
    </form>
  );
}
