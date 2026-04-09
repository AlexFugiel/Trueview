import CityPage from "@/components/CityPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bentonville, AR Window Cleaning — True View Services",
  description: "Exterior window cleaning in Bentonville, AR for executive homes, townhomes, and trail-side properties.",
};

export default function BentonvillePage() {
  return (
    <CityPage
      region="BENTONVILLE, ARKANSAS"
      headline="Bentonville window cleaning<br/>for glass-heavy, modern living."
      sub="From townhomes near the square to executive homes and trail-side properties, True View keeps Bentonville glass clean so the light and architecture stand out."
      bullets={[
        { title: "Common areas", body: "Downtown / Square, Coler area, Central/Bell, The Links, and neighborhoods feeding into major employers." },
        { title: "Use cases", body: "Making executive homes look sharp, glass near bike trails and patios, and townhomes that get a lot of dust." },
        { title: "System", body: "Pure water pole system, ideal for tall modern windows and tight access." },
      ]}
      ctaNote="Great before events, guests, and company visits."
      stats={[
        { label: "MODERN", value: "Glass-heavy designs" },
        { label: "FIRST-TIME OFFER", value: "$50 off" },
        { label: "TRAILSIDE", value: "Great for dusty areas" },
      ]}
      formCity="Bentonville, AR"
      emailSubject="Bentonville Booking Request"
      footerCity="Bentonville, AR"
    />
  );
}
