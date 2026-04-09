"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import type { Metadata } from "next";

export default function WorkWithUsPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const get = (n: string) => (f.elements.namedItem(n) as HTMLInputElement)?.value?.trim() ?? "";
    const fullName = `${get("first_name")} ${get("last_name")}`.trim();
    const lines = [
      "Hiring Application — True View Services",
      `Name: ${fullName}`,
      `Phone: ${get("phone")}`,
      `Email: ${get("email")}`,
      `Preferred Location: ${get("location")}`,
      `Availability: ${get("availability")}`,
      `Reliable Vehicle: ${get("vehicle")}`,
      `Message: ${get("message")}`,
    ];
    const subject = encodeURIComponent(`Hiring Application — ${fullName}`);
    const body = encodeURIComponent(lines.join("\n") + "\n—\nSubmitted via Work With Us page");
    window.location.href = `mailto:Trueviewimpact@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--ink)" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-40 flex items-center justify-between px-4 md:px-8"
        style={{
          height: 64,
          background: "rgba(0,0,0,.7)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(255,255,255,.1)",
        }}
      >
        <Link href="/" className="text-xs text-white/70 hover:text-white transition-colors">
          ← Back Home
        </Link>
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <img src="/images/trueview-logo.png" alt="True View Services" style={{ height: 38, width: "auto" }} />
        </Link>
        <div />
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="lux-bg">
          <div className="max-w-6xl mx-auto px-4 py-16 lg:py-20 grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <p className="text-xs tracking-[0.25em] text-white/50 uppercase">WORK WITH US</p>
              <h1 className="text-3xl sm:text-4xl font-semibold leading-tight">
                Join a team that takes pride in premium results.
              </h1>
              <div className="divider" />
              <p className="text-sm text-white/70 max-w-md">
                True View Services is growing across North Texas and Northwest Arkansas.
                We&apos;re looking for dependable, detail-oriented people who show up on time and care about doing work the right way.
              </p>

              <div className="flex flex-wrap gap-2 pt-1 text-sm text-white/80">
                {["Paid training", "Flexible schedule", "Growth opportunities", "Professional equipment"].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full text-xs"
                    style={{ border: "1px solid rgba(255,255,255,.15)", background: "rgba(255,255,255,.04)" }}
                  >
                    ◆ {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid sm:grid-cols-3 gap-4 text-xs">
                {[
                  { label: "ROLE", value: "Field Technician", sub: "Exterior window cleaning & detailing" },
                  { label: "LOCATIONS", value: "TX + NWA", sub: "North Texas & Northwest Arkansas" },
                  { label: "TRAITS", value: "Reliable & coachable", sub: "Quality-focused and respectful" },
                ].map((s) => (
                  <div key={s.label} className="card soft rounded-xl p-4">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-1">{s.label}</p>
                    <p className="text-sm font-semibold">{s.value}</p>
                    <p className="text-xs text-white/60 mt-1">{s.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Application form */}
            <div id="apply" className="card soft rounded-2xl p-6 lg:p-7 w-full max-w-xl ml-auto">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="min-w-0">
                  <p className="text-xs tracking-[0.22em] text-white/50 uppercase">APPLICATION</p>
                  <h2 className="text-lg font-semibold mt-1">Apply to work with True View</h2>
                </div>
                <span className="text-[11px] text-white/60 shrink-0">Fast response</span>
              </div>

              {sent ? (
                <div className="text-center py-10">
                  <p className="text-lg font-semibold" style={{ color: "var(--gold)" }}>Application sent!</p>
                  <p className="text-sm text-white/70 mt-2">We&apos;ll reach out by text or email.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4 min-w-0">
                  <div className="grid gap-1 min-w-0">
                    <label className="text-xs text-white/70">First Name</label>
                    <input name="first_name" required className="control" placeholder="First name" />
                  </div>
                  <div className="grid gap-1 min-w-0">
                    <label className="text-xs text-white/70">Last Name</label>
                    <input name="last_name" required className="control" placeholder="Last name" />
                  </div>
                  <div className="grid gap-1 min-w-0">
                    <label className="text-xs text-white/70">Phone</label>
                    <input name="phone" required inputMode="tel" className="control" placeholder="(###) ###-####" />
                  </div>
                  <div className="grid gap-1 min-w-0">
                    <label className="text-xs text-white/70">Email</label>
                    <input name="email" required type="email" className="control" placeholder="you@example.com" />
                  </div>
                  <div className="grid gap-1 min-w-0">
                    <label className="text-xs text-white/70">Preferred Location</label>
                    <select name="location" className="control">
                      <option>North Texas</option>
                      <option>Northwest Arkansas</option>
                      <option>Either / I can travel</option>
                    </select>
                  </div>
                  <div className="grid gap-1 min-w-0">
                    <label className="text-xs text-white/70">Availability</label>
                    <select name="availability" className="control">
                      <option>Weekdays</option>
                      <option>Weekends</option>
                      <option>Flexible</option>
                    </select>
                  </div>
                  <div className="grid gap-1 min-w-0 md:col-span-2">
                    <label className="text-xs text-white/70">Do you have a reliable vehicle?</label>
                    <select name="vehicle" className="control md:max-w-[280px]">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div className="grid gap-1 min-w-0 md:col-span-2">
                    <label className="text-xs text-white/70">Quick message</label>
                    <textarea name="message" rows={4} className="control" placeholder="Tell us briefly why you'd be a good fit (experience, schedule, etc.)" />
                  </div>
                  <div className="md:col-span-2 flex flex-wrap items-center gap-3">
                    <button type="submit" className="btn-gold">Submit Application</button>
                    <span className="text-xs text-white/70">We&apos;ll reach out by text or email.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* What we look for */}
        <section style={{ borderTop: "1px solid rgba(255,255,255,.1)", background: "rgba(0,0,0,.8)" }}>
          <div className="max-w-6xl mx-auto px-4 py-14 grid lg:grid-cols-3 gap-6">
            {[
              { label: "STANDARD", title: "Quality over speed", body: "We're premium. Details matter. If you take pride in your work, you'll fit." },
              { label: "RELIABILITY", title: "Show up & communicate", body: "On time, professional, respectful. That's how we grow and keep clients for life." },
              { label: "GROWTH", title: "Build with us", body: "As routes expand, strong people move up. We reward consistency." },
            ].map((c) => (
              <div key={c.label} className="card soft rounded-2xl p-6">
                <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-2">{c.label}</p>
                <h3 className="text-lg font-semibold mb-2">{c.title}</h3>
                <p className="text-sm text-white/70">{c.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid rgba(255,255,255,.1)" }}>
        <div className="max-w-6xl mx-auto px-4 py-6 text-xs text-white/60 flex flex-wrap items-center gap-4 justify-between">
          <div>© {new Date().getFullYear()} True View Services</div>
          <a href="#apply" className="text-xs text-white/60 hover:text-white/90">Back to application</a>
        </div>
      </footer>
    </div>
  );
}
