"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";

const CITIES = [
  { name: "Celina, TX", region: "North Dallas", href: "/celina-tx", img: "/images/celina-tx.jpg" },
  { name: "Prosper, TX", region: "North Dallas", href: "/prosper-tx", img: "/images/prosper-tx.jpg" },
  { name: "McKinney, TX", region: "North Dallas", href: "/mckinney-tx", img: "/images/mckinney-tx.jpg" },
  { name: "Fayetteville, AR", region: "Northwest Arkansas", href: "/fayetteville-ar", img: "/images/fayetteville-ar.jpg" },
  { name: "Rogers, AR", region: "Northwest Arkansas", href: "/rogers-ar", img: "/images/rogers-ar.jpg" },
  { name: "Bentonville, AR", region: "Northwest Arkansas", href: "/bentonville-ar", img: "/images/bentonville-ar.jpg" },
  { name: "Springdale, AR", region: "Northwest Arkansas", href: "/springdale-ar", img: "/images/springdale-ar.jpg" },
  { name: "Bella Vista, AR", region: "Northwest Arkansas", href: "/bella-vista-ar", img: "/images/bella-vista-ar.jpg" },
];

const FAQS = [
  { q: "Do you use ladders?", a: "We primarily use a water-fed pole system for safety and a consistent finish on high glass." },
  { q: "Will purified water leave spots?", a: "No — deionized, mineral-free water dries clear for a uniform sheen." },
  { q: "Do you clean interior windows?", a: "Right now we focus on exterior only. Ask about special cases." },
  { q: "What is your coverage area?", a: "Northwest Arkansas & North Dallas. We'll confirm your address at booking." },
];

export default function HomePage() {
  const [quoteSent, setQuoteSent] = useState(false);

  function handleQuote(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setQuoteSent(true);
  }

  return (
    <div style={{ background: "var(--ink)", minHeight: "100vh" }}>

      {/* NAV */}
      <header className="sticky top-0 z-40" style={{ background: "rgba(0,0,0,.6)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,.1)" }}>
        <div className="max-w-7xl mx-auto px-4 py-1 flex items-center justify-between gap-4">
          <Link href="#home" className="flex items-center">
            <img src="/images/trueview-logo.png" alt="True View Services" style={{ height: "clamp(48px,6vw,82px)", width: "auto" }} />
          </Link>
          <nav className="hidden md:flex items-center gap-5 text-sm text-white/80">
            {[["About","#about"],["Services","#services"],["Process","#process"],["FAQ","#faq"],["Book","#booking"]].map(([label,href]) => (
              <a key={label} href={href} className="hover:text-white transition-colors">{label}</a>
            ))}
            <Link href="/work-with-us" className="hover:text-white transition-colors">Work With Us</Link>
          </nav>
          <a href="#booking" className="btn-gold">Book an Appointment</a>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden" style={{ scrollMarginTop: 90 }}>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }} />
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,.55)" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-widest text-white/70">
              NWA & North Dallas • Professional Service • Detail Focused
            </p>
            <h1 className="text-4xl md:text-6xl font-semibold leading-tight">Luxury Exterior Window Cleaning</h1>
            <p className="mt-4 text-white/85 max-w-md leading-relaxed">
              Premium, streak-free results using purified water and a professional brush system. Meticulous frames. Crystal screens. First impressions that sparkle.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#booking" className="btn-gold">Book an Appointment</a>
              <a href="#services" className="rounded-xl border border-white/20 px-5 py-3 text-sm font-medium hover:bg-white/5 transition-colors">See Services</a>
              <span className="text-xs text-white/80 border border-white/15 rounded-full px-3 py-1">$50 off first service • Free quote</span>
            </div>
          </div>

          {/* Quote card */}
          <div className="card rounded-3xl p-8 max-w-md w-full md:justify-self-end">
            <h3 className="text-2xl font-semibold mb-2">Get a Free Quote</h3>
            <p className="text-white/75 text-sm mb-6">No pressure. Fast response. Exterior window cleaning tailored to your home.</p>
            {quoteSent ? (
              <div className="text-center py-10">
                <h4 className="text-2xl font-semibold mb-2" style={{ color: "var(--gold)" }}>Thank you!</h4>
                <p className="text-white/80 text-sm">Your quote request has been received. We&apos;ll be in touch shortly.</p>
                <p className="mt-3 text-xs text-white/60">Usually within <span style={{ color: "var(--gold)" }} className="font-medium">24 hours</span>.</p>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleQuote}>
                {["Full Name","Email Address","Phone Number","Address"].map((p, i) => (
                  <input key={p} required type={i===1?"email":i===2?"tel":"text"} placeholder={p} className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder-white/50 outline-none" />
                ))}
                <textarea rows={3} placeholder="Brief description (optional)" className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder-white/50 outline-none" />
                <button type="submit" className="btn-gold w-full justify-center">Request My Free Quote</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ABOUT */}
      <section id="about" className="py-20" style={{ scrollMarginTop: 90 }}>
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-10 items-start">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-semibold mb-4">About True View</h2>
            <p className="text-white/80 leading-relaxed">
              True View Services brings a <span style={{ color: "var(--gold)" }}>luxury-grade</span> standard to residential exterior window cleaning.
              We specialize in a water-fed pole system using deionized water for a spot-free finish that keeps glass brilliant longer.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm text-white/80">
              {["Premium homes & estates","Water-fed pole — safe for high glass","Detail-forward screens & frames","NWA & North Dallas"].map(item => (
                <li key={item} className="card rounded-xl p-4">• {item}</li>
              ))}
            </ul>
          </div>
          <aside className="card rounded-2xl p-6">
            <div className="text-sm text-white/70 mb-2">Offers</div>
            <div className="text-sm">• $50 off first service</div>
            <div className="text-sm">• Always free quotes</div>
          </aside>
        </div>
      </section>

      {/* HOW WE STARTED */}
      <section id="story" className="py-20" style={{ background: "rgba(255,255,255,.05)", scrollMarginTop: 90 }}>
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-semibold mb-4">How We Started</h2>
            <p className="text-white/80 leading-relaxed">
              Founded by Brenden Preston and Alex Fugiel, True View started with a simple idea: premium service that respects the home, the client&apos;s time, and the craft. What began as detailed exterior glass care turned into a methodical approach — purified water, safe tools, professional finishes — that consistently outperforms the old squeegee routine.
            </p>
            <p className="mt-4 text-white/80">
              Today, we bring that same precision to neighborhoods across Northwest Arkansas and North Dallas — raising the bar for how clean glass should look and feel.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-white/5">
            <img src="/images/founders.jpg" alt="True View founders" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <section id="results" className="py-24" style={{ scrollMarginTop: 90 }}>
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-xs uppercase tracking-[.22em] text-white/60">Proof</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold">What Sets Us Apart</h2>
          <div className="mt-3 h-[2px] w-28 rounded-full" style={{ background: "linear-gradient(90deg, rgba(212,175,55,0), rgba(212,175,55,.95), rgba(212,175,55,0))" }} />
          <p className="mt-4 text-white/75 max-w-2xl">Crystal-clear glass isn&apos;t luck — it&apos;s process. Purified water, pro brushes, and detail work that makes premium homes look premium.</p>

          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            {[
              { label: "Finish", title: "Spot-Free Dry", body: "Deionized water dries clean — no minerals left behind." },
              { label: "Precision", title: "Detail-Focused Process", body: "Every window cleaned with precision for a flawless, uniform finish." },
              { label: "Detail", title: "Frames & Screens", body: "Complete look — not just \"good from the street.\"" },
            ].map(s => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-xs text-white/60 uppercase tracking-widest">{s.label}</div>
                <div className="mt-2 text-lg font-semibold">{s.title}</div>
                <p className="mt-2 text-sm text-white/75">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 grid gap-6">
              <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5">
                <div className="aspect-[16/10] bg-white/5 overflow-hidden">
                  <img src="/images/results/feature.jpg" alt="Featured" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="text-sm font-medium">Front elevation — uniform, streak-free finish</div>
                  <p className="mt-2 text-sm text-white/75">The goal is a consistent reflection with no haze, spots, or drip lines — especially in direct sun.</p>
                </div>
              </div>
              <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5">
                <div className="aspect-[16/11] bg-white/5 overflow-hidden">
                  <img src="/images/results/job-5.jpg" alt="Job 5" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500" />
                </div>
                <div className="p-4 text-sm text-white/80">Second-story glass cleaned safely via water-fed pole.</div>
              </div>
            </div>
            <div className="lg:col-span-5 grid gap-6">
              {[
                { src: "/images/results/job-1.jpg", cap: "Exterior detailing completed with the same professional process." },
                { src: "/images/results/job-2.jpg", cap: "Equipment chosen for precision, not shortcuts." },
                { src: "/images/results/job-3.jpg", cap: "Screens washed & dried for a complete look." },
              ].map(j => (
                <div key={j.src} className="rounded-3xl overflow-hidden border border-white/10 bg-white/5">
                  <div className="aspect-[16/10] bg-white/5 overflow-hidden">
                    <img src={j.src} alt="Job" className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" />
                  </div>
                  <div className="p-4 text-sm text-white/80">{j.cap}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-4">
            {[
              { loc: "Homeowner — NWA", q: "Best our windows have looked since we moved in. No streaks — just clarity." },
              { loc: "Homeowner — North Dallas", q: "Professional, on time, and the glass literally sparkles in the morning light." },
              { loc: "Repeat Client", q: "They didn't just clean — they detailed. Huge difference on the frames and screens." },
            ].map(t => (
              <div key={t.loc} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-xs text-white/60">{t.loc}</div>
                <p className="mt-3 text-sm text-white/85">&ldquo;{t.q}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20" style={{ background: "rgba(255,255,255,.05)", scrollMarginTop: 90 }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-semibold">Our Services</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              { title: "Exterior Window Cleaning", desc: "Purified water-fed pole system for a spot-free, brilliant finish across your exterior glass.", items: ["Mineral-free rinse","Safe for high windows","Uniform sheen"] },
              { title: "Full Detail (Exterior + Screens)", desc: "Our premium deep clean adds full screen wash + careful frame touch-ups.", items: ["Screens washed & dried","Frames & sills attention","Photo proof on request"] },
              { title: "Add-Ons (By Request)", desc: "Ask about select exterior detailing add-ons to complement your clean.", items: ["Spot touch-ups","Light debris removal","Custom requests"] },
            ].map(s => (
              <article key={s.title} className="rounded-2xl card p-6">
                <h3 className="text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-white/80 text-sm">{s.desc}</p>
                <ul className="mt-4 text-sm text-white/80 space-y-2">{s.items.map(i => <li key={i}>• {i}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href="#booking" className="btn-gold">Get Free Quote</a>
            <p className="text-xs text-white/70 mt-2">$50 off first service</p>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="py-20" style={{ scrollMarginTop: 90 }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-semibold">Our Process</h2>
          <div className="mt-8 grid md:grid-cols-4 gap-6 text-sm">
            {[
              { step: "1) Rinse & Assess", body: "Quick walkthrough + gentle rinse to identify trouble spots." },
              { step: "2) Purified Clean", body: "Water-fed pole + deionized water removes film & minerals." },
              { step: "3) Detail & Dry", body: "Frames & screens attended, uniform sheen checked." },
              { step: "4) Final Check", body: "Walkthrough + optional photos for your records." },
            ].map(p => (
              <div key={p.step} className="rounded-2xl card p-6">
                <div className="font-semibold" style={{ color: "var(--gold)" }}>{p.step}</div>
                <p className="mt-2 text-white/80">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CITIES */}
      <section id="cities" className="py-20" style={{ background: "rgba(255,255,255,.03)", scrollMarginTop: 90 }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-semibold">Select Your Service Area</h2>
            <div className="mt-3 h-[2px] w-24 rounded-full mx-auto" style={{ background: "linear-gradient(90deg, rgba(212,175,55,0), rgba(212,175,55,.95), rgba(212,175,55,0))" }} />
            <p className="mt-3 text-white/70 text-sm">Choose your city to view availability and booking options.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CITIES.map(city => (
              <Link
                key={city.name}
                href={city.href}
                className="relative overflow-hidden rounded-[18px] min-h-[180px] flex items-end transition-transform duration-300 hover:scale-[1.03]"
                style={{ backgroundImage: `url('${city.img}')`, backgroundSize: "cover", backgroundPosition: "center", textDecoration: "none" }}
              >
                <div className="absolute inset-0 rounded-[18px]" style={{ background: "linear-gradient(90deg, rgba(0,0,0,.65) 0%, rgba(0,0,0,.25) 45%, rgba(0,0,0,.05) 100%)" }} />
                <div className="absolute inset-0 rounded-[18px] -z-10" style={{ background: "linear-gradient(135deg, #17191c, #0b0c0f)" }} />
                <div className="relative z-10 p-4">
                  <div className="text-[11px] tracking-[0.22em] uppercase text-white/70 mb-1">{city.region}</div>
                  <h3 className="text-lg font-semibold text-white" style={{ textShadow: "0 2px 6px rgba(0,0,0,.85)" }}>{city.name}</h3>
                  <p className="text-sm text-white/85 mt-1">Tap for details & booking.</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section id="faq" className="py-20" style={{ scrollMarginTop: 90 }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-semibold">FAQs</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-6 text-sm">
            {FAQS.map(f => (
              <div key={f.q} className="rounded-2xl card p-6">
                <div className="font-medium">{f.q}</div>
                <p className="text-white/80 mt-1">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOK */}
      <section id="booking" className="py-24" style={{ scrollMarginTop: 90 }}>
        <div className="max-w-5xl mx-auto px-4">
          <div className="rounded-3xl card p-6 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <h2 className="text-2xl md:text-3xl font-semibold">Book an Appointment</h2>
              <div className="rounded-full border border-amber-200/20 px-3 py-1 text-xs self-start" style={{ background: "linear-gradient(90deg, rgba(200,167,78,.2), transparent)" }}>
                $50 off first time • Free quote
              </div>
            </div>
            <form action="https://formspree.io/f/mykdaqek" method="POST" className="grid md:grid-cols-2 gap-4">
              <input type="hidden" name="form_type" value="Quote Request" />
              <div className="grid gap-1"><label className="text-xs text-white/70">First Name</label><input required name="first_name" className="control" placeholder="First name" /></div>
              <div className="grid gap-1"><label className="text-xs text-white/70">Last Name</label><input required name="last_name" className="control" placeholder="Last name" /></div>
              <div className="grid gap-1"><label className="text-xs text-white/70">Phone</label><input required name="phone" inputMode="tel" className="control" placeholder="214-901-3709" /></div>
              <div className="grid gap-1"><label className="text-xs text-white/70">Email</label><input required type="email" name="email" className="control" placeholder="you@example.com" /></div>
              <div className="grid gap-1">
                <label className="text-xs text-white/70">Service</label>
                <select name="service" className="control"><option>Exterior Window Cleaning</option><option>Full Detail (Exterior + Screens)</option></select>
              </div>
              <div className="grid gap-1"><label className="text-xs text-white/70">Preferred Date</label><input type="date" name="date" className="control" /></div>
              <div className="grid gap-1"><label className="text-xs text-white/70">Preferred Time</label><input type="time" name="time" className="control" /></div>
              <div className="grid gap-1"><label className="text-xs text-white/70">City / Neighborhood</label><input name="city" className="control" placeholder="NWA or North Dallas" /></div>
              <div className="grid gap-1 md:col-span-2"><label className="text-xs text-white/70">Street Address</label><input name="address" className="control" placeholder="1234 Elm Street" /></div>
              <div className="grid gap-1 md:col-span-2"><label className="text-xs text-white/70">Notes</label><textarea name="notes" rows={4} className="control" placeholder="Gate code, special requests, glass type, etc." /></div>
              <div className="md:col-span-2 flex items-center gap-3">
                <button type="submit" className="btn-gold">Send Request</button>
                <span className="text-xs text-white/70">We&apos;ll confirm by phone or email.</span>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16" style={{ scrollMarginTop: 90 }}>
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl card p-6">
            <div className="text-sm text-white/70 mb-3">Contact</div>
            <div className="text-sm font-medium">Brenden Preston – Owner</div>
            <div className="text-sm"><a href="tel:2149013709" className="hover:text-white">📞 214-901-3709</a></div>
            <div className="text-sm mb-4"><a href="mailto:Trueviewimpact@gmail.com" className="hover:text-white">✉ Trueviewimpact@gmail.com</a></div>
            <div className="text-sm font-medium">Alex Fugiel – Co-Owner</div>
            <div className="text-sm"><a href="tel:7017414053" className="hover:text-white">📞 701-741-4053</a></div>
            <div className="text-sm"><a href="mailto:alex.fugiel23@gmail.com" className="hover:text-white">✉ alex.fugiel23@gmail.com</a></div>
          </div>
          <div className="rounded-2xl card p-6">
            <div className="text-sm text-white/70 mb-2">Service Areas</div>
            <div className="text-sm mb-3">Northwest Arkansas • North Dallas</div>
            <div className="aspect-[3/2] rounded-xl overflow-hidden border border-white/10 bg-white/5">
              <iframe src="https://www.google.com/maps/d/embed?mid=1OBxH2VClAHlN2Y9dNYFlIjOIgvC5HzQ" width="100%" height="100%" style={{ border: 0 }} loading="lazy" />
            </div>
          </div>
          <div className="card soft rounded-2xl p-6">
            <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-2">Why Choose True View</p>
            <h3 className="text-lg font-semibold mb-1">Why Homeowners Choose True View</h3>
            <div className="text-sm mb-3" style={{ color: "var(--gold)" }}>★★★★★</div>
            <ul className="space-y-2 text-sm text-white/70">
              {["Fully insured & professionally equipped","Advanced water-fed pole technology","Streak-free, detail-focused results","Respectful, uniformed technicians","Trusted across North Texas & Northwest Arkansas"].map(i => <li key={i}>• {i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* SOCIAL */}
      <section className="py-16" style={{ background: "rgba(255,255,255,.05)" }}>
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-xl font-semibold mb-3">Follow Us</h2>
          <p className="text-white/70 mb-6 max-w-xl mx-auto">Stay connected with True View Services for updates, offers, and results.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="https://www.instagram.com/trueview.services" target="_blank" rel="noopener noreferrer" className="btn-gold rounded-full">Instagram</a>
          </div>
        </div>
      </section>

      {/* WORK WITH US CTA */}
      <section style={{ borderTop: "1px solid rgba(255,255,255,.1)", background: "rgba(0,0,0,.8)" }}>
        <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <p className="text-xs tracking-[0.25em] text-white/50 uppercase">Work With True View</p>
            <h2 className="text-2xl font-semibold">Looking for reliable, motivated people.</h2>
            <p className="text-sm text-white/70 max-w-md">True View Services is growing across North Texas and Northwest Arkansas. We&apos;re always looking for dependable, detail-oriented individuals who take pride in quality work.</p>
            <ul className="text-sm text-white/70 space-y-2">
              {["Competitive pay","Flexible schedules","Opportunity to grow with the company","Professional equipment & training provided"].map(i => <li key={i}>• {i}</li>)}
            </ul>
            <Link href="/work-with-us" className="btn-gold inline-flex mt-2">Apply Now ↗</Link>
          </div>
          <div className="card soft rounded-2xl p-6">
            <p className="text-sm text-white/70 mb-4">Interested in joining the team? Fill out a quick application and we&apos;ll be in touch.</p>
            <Link href="/work-with-us" className="btn-gold w-full justify-center">Go to Application</Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,.1)" }}>
        <div className="max-w-7xl mx-auto px-4 py-8 text-xs text-white/60 flex flex-wrap items-center gap-4 justify-between">
          <div>© {new Date().getFullYear()} True View Services</div>
          <div className="flex items-center gap-2">
            <span className="h-[1px] w-8 inline-block" style={{ backgroundColor: "var(--silver)" }} />
            <span className="tracking-widest" style={{ color: "var(--silver)" }}>LUXURY • CLEAN</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
