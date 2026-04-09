import CityPage from "@/components/CityPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Celina, TX Window Cleaning — True View Services",
  description: "Exterior window cleaning in Celina, TX for new builds, custom homes, and acreage properties.",
};

export default function CelinaPage() {
  return (
    <CityPage
      region="CELINA, TEXAS"
      headline="Celina's cleanest exterior glass<br/>for new builds and custom homes."
      sub="Celina is booming with fresh construction, custom homes, and acreage properties. True View keeps the glass as clean as the build — no streaks, no hard water haze."
      bullets={[
        { title: "Common neighborhoods", body: "Light Farms, Mustang Lakes, Sutton Fields, Creeks of Legacy, Ownby Ranch, and surrounding custom properties." },
        { title: "Use cases", body: "Post-construction cleanups, first deep clean after move-in, and recurring maintenance for acreage glass." },
        { title: "System", body: "Pure water pole system to safely reach high windows without trampling landscaping." },
      ]}
      ctaNote="Direct owner communication. No call centers."
      stats={[
        { label: "NEW BUILDS", value: "Dust & overspray removal" },
        { label: "FIRST-TIME OFFER", value: "$50 off" },
        { label: "ROUTES", value: "Quarterly & semi-annual" },
      ]}
      formCity="Celina, TX"
      emailSubject="Celina Booking Request"
      footerCity="Celina, TX"
    />
  );
}
