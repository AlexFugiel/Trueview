import CityPage from "@/components/CityPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "McKinney, TX Window Cleaning — True View Services",
  description: "Exterior window cleaning in McKinney, TX for historic district homes, estates, and master-planned communities.",
};

export default function McKinneyPage() {
  return (
    <CityPage
      region="MCKINNEY, TEXAS"
      headline="McKinney window cleaning<br/>for historic charm and new builds."
      sub="From the historic district to estates and master-planned communities, True View keeps McKinney glass clear so brick, trees, and architecture get the attention."
      bullets={[
        { title: "Common areas", body: "Historic Downtown, Stonebridge Ranch, Trinity Falls, Adriatica, and major master-planned communities." },
        { title: "Use cases", body: "Pre-listing or staging, freshening up older windows, and keeping big front elevations sharp." },
        { title: "System", body: "Pure water pole system to safely reach tall glass without damaging landscaping." },
      ]}
      ctaNote="Great for listing photos, appraisals, and long-term owners."
      stats={[
        { label: "HISTORIC", value: "Older glass refreshed" },
        { label: "FIRST-TIME OFFER", value: "$50 off" },
        { label: "ESTATES", value: "Perfect for large homes" },
      ]}
      formCity="McKinney, TX"
      emailSubject="McKinney Booking Request"
      footerCity="McKinney, TX"
    />
  );
}
