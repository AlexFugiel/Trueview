import CityPage from "@/components/CityPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bella Vista, AR Window Cleaning — True View Services",
  description: "Exterior window cleaning in Bella Vista, AR for lake homes, woods lots, and steep drives. Clear glass for serious views.",
};

export default function BellaVistaPage() {
  return (
    <CityPage
      region="BELLA VISTA, ARKANSAS"
      headline="Bella Vista window cleaning<br/>for lake views and tree lines."
      sub="Lake homes, woods lots, steep drives, and tons of trees — True View keeps the glass clean so sunrises, sunsets, and fall colors actually show through."
      bullets={[
        { title: "Common areas", body: "Lake Windsor, Loch Lomond, Lake Avalon, Highlands, and trail-heavy streets with a ton of trees and pollen." },
        { title: "Use cases", body: "Cleaning glass facing the water or woods, post-storm cleaning, and annual refreshes after heavy pollen seasons." },
        { title: "System", body: "Water-fed pole with pure water to reach high decks, steep grades, and tricky access." },
      ]}
      ctaNote="Best before guests, holidays, or listing photos."
      stats={[
        { label: "LAKE / WOODS", value: "Views brought back" },
        { label: "FIRST-TIME OFFER", value: "$50 off" },
        { label: "GRADE", value: "Built for steep drives" },
      ]}
      formCity="Bella Vista, AR"
      emailSubject="Bella Vista Booking Request"
      footerCity="Bella Vista, AR"
    />
  );
}
