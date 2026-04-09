import CityPage from "@/components/CityPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Springdale, AR Window Cleaning — True View Services",
  description: "Exterior window cleaning in Springdale, AR for subdivisions, family homes, and storefronts.",
};

export default function SpringdalePage() {
  return (
    <CityPage
      region="SPRINGDALE, ARKANSAS"
      headline="Springdale window cleaning<br/>for busy families and small businesses."
      sub="Subdivisions, older homes, and small storefronts — True View keeps glass clear so houses feel fresh and businesses don't look forgotten."
      bullets={[
        { title: "Common areas", body: "Elm Springs corridor, Don Tyson, Downtown Springdale, and neighborhoods off I-49 and 412." },
        { title: "Use cases", body: "Family homes that haven't had windows cleaned in years, small office glass, and pre-sale touch-ups." },
        { title: "System", body: "Pure water pole system for quick, efficient routes through subdivisions." },
      ]}
      ctaNote="Easy scheduling around school, work, and kids."
      stats={[
        { label: "FAMILY", value: "Subdivisions & yards" },
        { label: "FIRST-TIME OFFER", value: "$50 off" },
        { label: "SMALL BIZ", value: "Light storefront work" },
      ]}
      formCity="Springdale, AR"
      emailSubject="Springdale Booking Request"
      footerCity="Springdale, AR"
    />
  );
}
