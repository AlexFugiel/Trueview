import Link from "next/link";

export default function CityFooter({ city }: { city: string }) {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,.1)" }}>
      <div className="max-w-6xl mx-auto px-4 py-6 text-xs text-white/60 flex flex-wrap items-center gap-4 justify-between">
        <div>© {new Date().getFullYear()} True View Services • {city}</div>
        <Link href="/" className="text-xs text-white/60 hover:text-white/90">
          Back to main site
        </Link>
      </div>
    </footer>
  );
}
