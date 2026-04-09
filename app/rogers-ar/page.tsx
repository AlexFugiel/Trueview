import CityPage from "@/components/CityPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rogers, AR Window Cleaning — True View Services",
  description: "Exterior window cleaning in Rogers, AR for established neighborhoods and new construction.",
};

export default function RogersPage() {
  return (
    <CityPage
      region="ROGERS, ARKANSAS"
      headline="Window cleaning for Rogers homes<br/>that always need to look put-together."
      sub="Established neighborhoods, new construction, and everything around Pleasant Grove and Pinnacle — True View keeps the glass sharp so the house doesn't look tired."
      bullets={[
        { title: "Common areas", body: "Pleasant Grove, Pinnacle area, Downtown Rogers, Shadow Valley vicinity, and I-49 corridor neighborhoods." },
        { title: "Use cases", body: "Pre-listing cleans, maintaining curb appeal in HOA neighborhoods, and touch-up before hosting." },
        { title: "System", body: "Pure water pole system for two-story glass, entries, and back patios." },
      ]}
      ctaNote="Great for homes near shopping, schools, and golf."
      stats={[
        { label: "ESTABLISHED", value: "Older glass refreshed" },
        { label: "FIRST-TIME OFFER", value: "$50 off" },
        { label: "TIMING", value: "Often within 1–3 days" },
      ]}
      formCity="Rogers, AR"
      emailSubject="Rogers Booking Request"
      footerCity="Rogers, AR"
    />
  );
}
