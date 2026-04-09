import CityPage from "@/components/CityPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fayetteville, AR Window Cleaning — True View Services",
  description: "Exterior window cleaning in Fayetteville, AR for hillside homes, rentals, and family neighborhoods.",
};

export default function FayettevillePage() {
  return (
    <CityPage
      region="FAYETTEVILLE, ARKANSAS"
      headline="Fayetteville window cleaning<br/>for hillsides, rentals, and family homes."
      sub="From hillside homes above town to student rentals and family neighborhoods, True View keeps Fayetteville glass clean so the view actually shows."
      bullets={[
        { title: "Common areas", body: "Mission & Crossover, Washington/Van Asche, Wedington, uptown apartments, and neighborhoods off MLK and I-49." },
        { title: "Use cases", body: "Move-in / move-out cleans, rentals that need to look respectable, and family homes that catch a ton of pollen and dust." },
        { title: "System", body: "Pure water pole system for tall hillside glass and tight driveways." },
      ]}
      ctaNote="Perfect for pre-lease photos and showings."
      stats={[
        { label: "RENTALS", value: "Student & family units" },
        { label: "FIRST-TIME OFFER", value: "$50 off" },
        { label: "SEASONAL", value: "Great after pollen season" },
      ]}
      formCity="Fayetteville, AR"
      emailSubject="Fayetteville Booking Request"
      footerCity="Fayetteville, AR"
    />
  );
}
