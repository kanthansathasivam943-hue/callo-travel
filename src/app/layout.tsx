import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CalloTravel | Tailor-Made Sri Lanka Tours & Travel Experiences",
    template: "%s | CalloTravel Sri Lanka",
  },
  description:
    "Explore Sri Lanka with CALLO TRAVEL (PVT) LTD — Colombo-based travel specialists crafting tailor-made cultural tours, hill-country train journeys, wildlife safaris, and tropical beach escapes.",
  keywords: [
    "Sri Lanka tours",
    "CalloTravel",
    "CALLO TRAVEL PVT LTD",
    "Sri Lanka travel agency Colombo",
    "Sigiriya tours",
    "Ella train journey",
    "Yala leopard safari",
    "Galle Fort holidays",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#DE1F30]/15 selection:text-[#1A459D]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
