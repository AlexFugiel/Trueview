"use client";
import Link from "next/link";
import Image from "next/image";

export default function CityHeader() {
  return (
    <header
      className="sticky top-0 z-50 flex items-center justify-between px-4 md:px-8"
      style={{
        height: 64,
        background: "rgba(0,0,0,.7)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,.1)",
      }}
    >
      {/* Left: back link */}
      <Link
        href="/#cities"
        className="text-xs text-white/70 hover:text-white transition-colors"
        style={{ fontSize: 12 }}
      >
        ← All service areas
      </Link>

      {/* Center: logo */}
      <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex items-center">
        <img
          src="/images/trueview-logo.png"
          alt="True View Services"
          style={{ height: 38, width: "auto" }}
        />
      </Link>

      {/* Right: spacer */}
      <div />
    </header>
  );
}
