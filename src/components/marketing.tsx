import { LeadForm } from "@/components/lead-form";

// Days left until the reported FSDA implementation date — honest urgency.
const DEADLINE = new Date("2026-11-01T00:00:00+05:30");
const daysLeft = Math.max(0, Math.ceil((DEADLINE.getTime() - Date.now()) / 86400000));

export function MarketingPage() {
  return (
    <>
      {/* header */}
      <header className="sticky top-0 z-50 border-b hairline bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pine text-lg font-bold text-white" aria-hidden>✚</span>
            <span className="leading-tight">
              <span className="block font-serif text-lg font-semibold text-ink">meds.overdo.ai</span>
              <span className="hidden text-[0.62rem] font-medium uppercase tracking-[0.22em] text-muted min-[420px]:block">
                Pharmacy websites · Uttar Pradesh
              </span>
            </span>
          </span>
          <a href="#preview" className="shrink-0 rounded-full bg-pine px-4 py-2.5 text-[0.8rem] font-semibold text-white transition-colors hover:bg-pine-deep sm:px-5">
            Free preview
          </a>
        </div>
      </header>

      {/* hero — welcoming first, the weight of the deadline underneath */}
      <section className="hero-band text-white">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 lg:pb-20 lg:pt-20">
          <p className="tag inline-block rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-1.5 text-amber-200">
            {daysLeft} days left · UP FSDA deadline · 1 November 2026
          </p>
          <h1 className="mt-6 max-w-3xl font-serif text-4xl font-medium leading-[1.12] sm:text-5xl lg:text-6xl">
            Welcome to the right side of the new pharmacy rule.
          </h1>
          <p className="mt-5 max-w-xl text-lg font-light leading-relaxed text-white/85">
            The Uttar Pradesh Food Safety and Drug Administration now expects every retail and hospital
            pharmacy to publish its licence, pharmacist, stock, and prices on a public website.
            Getting compliant is genuinely simple — when someone does it for you. That is what we are here for.
          </p>
          <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-white/60">
            Nobody wants questions from the drug inspector about why their store is not online yet —
            and nobody should have to become a website expert to avoid them. You run your pharmacy;
            we handle the rule.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#preview" className="rounded-full bg-white px-8 py-4 text-[0.95rem] font-bold text-pine-deep transition-colors hover:bg-mint">
              Get your free preview →
            </a>
            <a href="/?store=aarogya" className="rounded-full border border-white/40 px-7 py-4 text-[0.9rem] font-semibold text-white transition-colors hover:bg-white/10">
              See a live compliant pharmacy
            </a>
          </div>
          <p className="mt-4 text-sm text-white/60">Free preview first — you decide only after seeing your own store's website.</p>
        </div>
      </section>

      {/* why waiting is the expensive option — honest FOMO */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
          The pharmacies that move early will have the easiest year
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            ["The rush is coming", "Uttar Pradesh has tens of thousands of licensed pharmacies, all needing the same thing before the same date. Every developer in the state will be booked solid in the final months — at whatever price they choose to name."],
            ["The inspector will not wait", "The direction does not pause because a chemists' association is objecting to it. When an inspection happens, 'my website is being made' is a much harder conversation than showing it on your phone."],
            ["Early looks good — to customers too", "The same page that satisfies the rule also shows patients your licence, your pharmacist, and your real stock. The first compliant pharmacy in your area earns trust the others will have to win back."],
          ].map(([t, d]) => (
            <div key={t} className="card rounded-2xl p-6">
              <p className="font-serif text-lg font-medium text-ink">{t}</p>
              <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* everything included */}
      <section className="border-y hairline bg-mint/40">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <h2 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">Everything the rule asks for — done for you</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Licence & identity page", "Your registered name, drug licence number, licence holder, and licensed premises — published exactly as the directions require."],
              ["Pharmacist credentials", "Your appointed pharmacist's name, registration number, and photograph — updated whenever staff change."],
              ["Searchable stock & prices", "Your full inventory — even thousands of medicines — searchable in seconds, with the weekly-update timestamps the rule expects."],
              ["Hospital price transparency", "PTR and PTC disclosure for hospital and in-patient pharmacies, alongside MRP."],
              ["Counter QR code", "A print-ready QR poster for your counter linking straight to your compliance page."],
              ["Weekly updates handled", "Send your stock export on WhatsApp — we keep the site current. Optional care plan, cancel anytime."],
            ].map(([t, d]) => (
              <div key={t} className="card rounded-2xl p-6">
                <p className="flex items-center gap-2.5 font-semibold text-pine">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden><path d="M20 6 9 17l-5-5"/></svg>
                  {t}
                </p>
                <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* the price — positioned as relief, not the hook */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">And no — it does not cost what you fear</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Custom website development normally quotes around <span className="font-semibold text-ink line-through decoration-red-400 decoration-2">₹1,00,000</span> for
            something like this. Because we build pharmacies — and only pharmacies — yours is ready in days at a fraction of that.
          </p>
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-3xl border border-pine/25 bg-mint/40 px-10 py-8">
            <div>
              <p className="font-serif text-5xl font-semibold text-pine-deep sm:text-6xl">₹9,999</p>
              <p className="mt-1 text-sm font-medium text-muted">one-time · launch offer, <span className="font-bold text-red-600">90% off</span> standard development cost</p>
            </div>
          </div>
          <p className="mt-5 text-sm text-muted">
            The preview comes first and costs nothing. You will never pay for a website you have not already seen working for your own store.
          </p>
        </div>
      </section>

      {/* how it works */}
      <section className="border-y hairline bg-mint/40">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <h2 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">Live in days, not months</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              ["1", "Ask for your free preview", "Fill the short form below — name, number, store name, city. Thirty seconds, nothing more."],
              ["2", "We prepare your website", "Your store's details go into your own compliance website. We call or WhatsApp you the link, usually the same day."],
              ["3", "Decide after you have seen it", "Like it? ₹9,999 one-time and it is yours — hosted, maintained, compliant. Don't like it? It cost you nothing."],
            ].map(([n, t, d]) => (
              <div key={n}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-pine font-serif text-lg font-bold text-white">{n}</span>
                <p className="mt-4 font-serif text-xl font-medium text-ink">{t}</p>
                <p className="mt-2 leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* the lead form — the whole point of the page */}
      <section id="preview" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-xl">
          <h2 className="text-center font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">Get your free website preview</h2>
          <p className="mt-3 text-center leading-relaxed text-muted">
            You are thirty seconds away from never thinking about this rule again.
          </p>
          <div className="card mt-8 rounded-2xl p-6 sm:p-8">
            <LeadForm />
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t hairline bg-pine-deep py-10 text-white/70">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-serif text-lg font-semibold text-white">meds.overdo.ai</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed">
            Compliance websites for Uttar Pradesh pharmacies — built to the disclosures described in the
            UP FSDA pharmacy-website directions reported under circular FSDA/OC/2026-27/3208. Confirm the
            signed order and exact format with your district drug inspector.
          </p>
        </div>
      </footer>
    </>
  );
}
