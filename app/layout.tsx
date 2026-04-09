import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "True View Services — Luxury Exterior Window Cleaning",
  description: "Luxury exterior window cleaning in Northwest Arkansas & North Dallas. Water-fed pole system. $50 off first service. Free quotes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
