import CityPage from "@/components/CityPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prosper, TX Window Cleaning — True View Services",
  description: "Exterior window cleaning in Prosper, TX for large glass fronts and luxury neighborhoods.",
};

export default function ProsperPage() {
  return (
    <CityPage
      region="PROSPER, TEXAS"
      headline="Precision window cleaning for<br/>Prosper's high-end neighborhoods."
      sub="Prosper homes come with big glass, tall entries, and long sightlines. True View keeps that glass invisible so the architecture and landscaping do the talking."
      bullets={[
        { title: "Common neighborhoods", body: "Windsong Ranch, Star Trail, Gentle Creek, Lakes of La Cima, Whitley Place, and surrounding luxury areas." },
        { title: "Use cases", body: "Maintaining curb appeal, refreshing glass around pools and patios, and pre-event cleaning before hosting." },
        { title: "System", body: "Water-fed pole with pure water for tall, multi-story glass and big front elevations." },
      ]}
      ctaNote="Built for large homes and detailed drive-ups."
      stats={[
        { label: "BIG GLASS", value: "Front towers & entries" },
        { label: "FIRST-TIME OFFER", value: "$50 off" },
        { label: "POOL & PATIO", value: "Perfect for outdoor spaces" },
      ]}
      formCity="Prosper, TX"
      emailSubject="Prosper Booking Request"
      footerCity="Prosper, TX"
    />
  );
}
