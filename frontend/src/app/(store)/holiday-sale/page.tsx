import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Inter } from "next/font/google";
import { getHolidaySale } from "@/lib/queries";
import {
  HolidayAnnouncementStrip,
  HolidayHero,
  HolidayOffersStrip,
} from "@/components/holiday-sale/hero";
import { SinglesSection } from "@/components/holiday-sale/singles-section";
import { BundlesSection } from "@/components/holiday-sale/bundles-section";
import { GiftsAndSkinSection } from "@/components/holiday-sale/gifts-and-skin";
import {
  HolidayCalendarSection,
  HolidayCountdownSection,
  OfferTermsAndFaqsSection,
} from "@/components/holiday-sale/calendar-countdown-terms";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Holiday Sale — 40% Off Serums & 50% Off Bundles",
  description:
    "The Dermisque UK Holiday 2026 sale runs 12 December 2026 – 10 January 2027. Enjoy 40% off every serum and 50% off serum bundles and gift sets.",
  alternates: { canonical: "/holiday-sale" },
};

export default async function HolidaySalePage() {
  // prices come from the API, so the page always shows what checkout will charge
  const sale = await getHolidaySale();

  return (
    <div
      className={`${cormorant.variable} ${dmSans.variable} ${inter.variable} relative flex w-full flex-col bg-[#FBF7F0] text-[#16201C]`}
    >
      <a
        href="#holiday-sale-main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-1 focus:text-[#16201C] focus:underline"
      >
        Skip to content
      </a>

      <HolidayAnnouncementStrip />

      <div id="holiday-sale-main" className="flex w-full flex-col items-center gap-[50px]">
        <HolidayHero />
        <HolidayOffersStrip />
        <SinglesSection sale={sale} />
        <BundlesSection sale={sale} />
        <GiftsAndSkinSection sale={sale} />
        <HolidayCalendarSection />
        <HolidayCountdownSection />
        <OfferTermsAndFaqsSection />
      </div>
    </div>
  );
}
