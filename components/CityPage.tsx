"use client";

import { useState, FormEvent } from "react";
import CityHeader from "./CityHeader";
import CityFooter from "./CityFooter";

interface Stat { label: string; value: string; }
interface Bullet { title: string; body: string; }

interface CityPageProps {
  region: string;          // e.g. "BELLA VISTA, ARKANSAS"
  headline: string;
  sub: string;
  bullets: Bullet[];
  ctaNote: string;
  stats: Stat[];
  formCity: string;        // pre-filled city field value
  emailSubject: string;
  footerCity: string;
}

const TYPEFORM_EMAIL = "Trueviewimpact@gmail.com";

export default function CityPage({
  region, headline, sub, bullets, ctaNote, stats, formCity, emailSubject, footerCity,
}: CityPageProps) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const get = (n: string) => (f.elements.namedItem(n) as HTMLInputElement)?.value?.trim() ?? "";
    const fullName = `${get("first_name")} ${get("last_name")}`.trim();
    const lines = [
      `City Page: ${formCity}`,
      `Name: ${fullName}`,
      `Phone: ${get("phone")}`,
      `Email: ${get("email")}`,
      `Service: ${get("service")}`,
      `Preferred Date: ${get("date") || "(any)"}`,
      `Preferred Time: ${get("time") || "(any)"}`,
      `City/Area: ${get("city")}`,
      `Service Address: ${get("address")}`,
      `Notes: ${get("notes")}`,
    ];
    const subject = encodeURIComponent(`${emailSubject} — ${get("service")}`);
    const body = encodeURIComponent(lines.join("\n") + `\n—\nSubmitted via ${formCity} city page`);
    window.location.href = `mailto:${TYPEFORM_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--ink)" }}>
      <CityHeader />

      <main className="flex-1">
        <section className="lux-bg">
          <div className="max-w-6xl mx-auto px-4 py-16 lg:py-20 grid lg:grid-cols-2 gap-10 items-start">

            {/* ── Left ── */}
            <div className="space-y-6">
              <p className="text-xs tracking-[0.25em] text-white/50 uppercase">{region}</p>
              <h1
                className="text-3xl sm:text-4xl font-semibold leading-tight"
                dangerouslySetInnerHTML={{ __html: headline }}
              />
              <div className="divider" />
              <p className="text-sm text-white/70 max-w-md">{sub}</p>

              <div className="grid gap-3 text-sm">
                {bullets.map((b, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="mt-1" style={{ color: "var(--gold)" }}>◆</span>
                    <p><strong>{b.title}:</strong> {b.body}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2 items-center">
                <a href="#booking" className="btn-gold">
                  Book {footerCity} visit <span className="text-xs">↗</span>
                </a>
                <p className="text-[11px] text-white/60">{ctaNote}</p>
              </div>

              <div className="mt-6 grid sm:grid-cols-3 gap-4 text-xs text-white/65">
                {stats.map((s, i) => (
                  <div key={i} className="card soft rounded-xl p-3">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-1">{s.label}</p>
                    <p className="text-sm font-semibold">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Booking card ── */}
            <div
              id="booking"
              className="card soft rounded-2xl p-6 lg:p-7 mt-4 lg:mt-0 w-full max-w-xl ml-auto"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="min-w-0">
                  <p className="text-xs tracking-[0.22em] text-white/50 uppercase">BOOK {region.split(",")[0]}</p>
                  <h2 className="text-lg font-semibold mt-1">Request a {footerCity} appointment</h2>
                </div>
                <span className="text-[11px] text-white/60 shrink-0">$50 off first service</span>
              </div>

              {sent ? (
                <div className="text-center py-10">
                  <p className="text-lg font-semibold" style={{ color: "var(--gold)" }}>Request sent!</p>
                  <p className="text-sm text-white/70 mt-2">We&apos;ll be in touch by phone or email shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4 min-w-0">
                  <div className="grid gap-1 min-w-0">
                    <label className="text-xs text-white/70">First Name</label>
                    <input required name="first_name" className="control" placeholder="First name" />
                  </div>
                  <div className="grid gap-1 min-w-0">
                    <label className="text-xs text-white/70">Last Name</label>
                    <input required name="last_name" className="control" placeholder="Last name" />
                  </div>
                  <div className="grid gap-1 min-w-0">
                    <label className="text-xs text-white/70">Phone</label>
                    <input required name="phone" inputMode="tel" className="control" placeholder="(###) ###-####" />
                  </div>
                  <div className="grid gap-1 min-w-0">
                    <label className="text-xs text-white/70">Email</label>
                    <input required type="email" name="email" className="control" placeholder="you@example.com" />
                  </div>
                  <div className="grid gap-1 min-w-0">
                    <label className="text-xs text-white/70">Service</label>
                    <select name="service" className="control">
                      <option>Exterior Window Cleaning</option>
                      <option>Full Detail (Exterior + Screens)</option>
                    </select>
                  </div>
                  <div className="grid gap-1 min-w-0">
                    <label className="text-xs text-white/70">Preferred Date</label>
                    <input type="date" name="date" className="control" />
                  </div>
                  <div className="grid gap-1 min-w-0 md:col-span-2">
                    <label className="text-xs text-white/70">Preferred Time</label>
                    <input type="time" name="time" className="control md:max-w-[220px]" />
                  </div>
                  <div className="grid gap-1 min-w-0 md:col-span-2">
                    <label className="text-xs text-white/70">City / Area</label>
                    <input name="city" className="control" defaultValue={formCity} />
                  </div>
                  <div className="grid gap-1 min-w-0 md:col-span-2">
                    <label className="text-xs text-white/70">Service Address</label>
                    <input required name="address" className="control" placeholder="Street address (ex: 123 Main St)" />
                  </div>
                  <div className="grid gap-1 min-w-0 md:col-span-2">
                    <label className="text-xs text-white/70">Notes</label>
                    <textarea name="notes" rows={3} className="control" placeholder="Gate code, size of home, glass details, etc." />
                  </div>
                  <div className="md:col-span-2 flex flex-wrap items-center gap-3">
                    <button type="submit" className="btn-gold">
                      Send {footerCity} request
                    </button>
                    <span className="text-xs text-white/70">You&apos;ll get a confirmation by phone or email.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <CityFooter city={footerCity} />
    </div>
  );
}
