import { LeadForm } from "@/components/lead-form";

// icons — no emoji, inline SVGs
const I = {
  gavel: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m14 13-7.5 7.5a2.1 2.1 0 0 1-3-3L11 10"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/></svg>
  ),
  clock: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
  ),
  shield: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1 1 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
  ),
  licence: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect width="18" height="14" x="3" y="5" rx="2"/><path d="M7 10h4M7 14h7"/><circle cx="16.5" cy="10.5" r="1.5"/></svg>
  ),
  user: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>
  ),
  search: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  ),
  qr: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><path d="M14 14h3v3h-3zM21 14v3M17 21h4"/></svg>
  ),
  whatsapp: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
  ),
  hospital: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v18M3 12h18"/><rect width="18" height="18" x="3" y="3" rx="4"/></svg>
  ),
  refresh: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6"/></svg>
  ),
};

export function MarketingPage() {
  return (
    <>
      {/* header */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <span className="flex items-center gap-2.5">
            <img src="/overdo-logo.svg" alt="overdo" className="h-[33px] w-[33px] self-center" />
            <span className="flex flex-col justify-center">
              <span className="font-serif text-[21px] font-bold leading-[0.95] text-ink">meds<span className="mkt-accent">.</span></span>
              <span className="mt-px whitespace-nowrap text-[8px] font-medium uppercase leading-none tracking-[0.21em] text-muted">by overdo.ai</span>
            </span>
          </span>
          <a href="#preview" className="mkt-btn-primary shrink-0 rounded-full px-4 py-2.5 text-[0.8rem] font-semibold sm:px-5">
            Free preview
          </a>
        </div>
      </header>

      {/* hero — one line, one promise, product does the talking */}
      <section className="mkt-hero">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-12 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-16 lg:pt-16">
          <div>
            <p className="mkt-badge inline-block rounded-full px-4 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.14em]">
              In force since 1 Nov 2026 · UP FSDA
            </p>
            <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.1] text-ink sm:text-5xl lg:text-[3.6rem]">
              Your pharmacy.<br />Online. Compliant.<br /><span className="mkt-accent">Done for you.</span>
            </h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
              The government rule is already live. Your website can be too — within 24 hours.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#preview" className="mkt-btn-primary rounded-full px-8 py-4 text-[0.95rem] font-bold">
                Get your free preview →
              </a>
              <a target="_blank" rel="noopener" href="https://aarogya.meds.overdo.ai/" className="rounded-full border-2 border-ink/80 px-7 py-[0.9rem] text-[0.9rem] font-bold text-ink transition hover:bg-ink hover:text-white">
                See it live
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">Free first. You decide after seeing your own store online.</p>
          </div>

          {/* the product IS the visual */}
          <div className="relative mx-auto w-full max-w-[300px] lg:max-w-[320px]">
            <div className="overflow-hidden rounded-[2.4rem] border-[6px] border-ink shadow-[0_36px_90px_-24px_rgba(0,0,0,0.45)]">
              <img src="/demo-phone.png" alt="A real pharmacy compliance website on a phone" className="w-full" />
            </div>
            <div className="absolute -bottom-5 -left-6 rounded-2xl bg-white px-5 py-3 shadow-xl border border-black/5">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted">Live within 24 hours</p>
              <p className="font-serif text-lg font-semibold text-ink">Your store, like this</p>
            </div>
          </div>
        </div>
      </section>

      {/* the fear strip — three icons, three lines */}
      <section className="border-y border-black/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-3 sm:px-8">
          {[
            [I.gavel, "The rule is already active", "Inspections don't wait for anyone."],
            [I.clock, "Everyone needs it at once", "Developers get busier — and pricier."],
            [I.shield, "Compliant = trusted", "Patients see your licence, not your excuses."],
          ].map(([icon, t, d]) => (
            <div key={t as string} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">{icon}</span>
              <div>
                <p className="font-serif text-lg font-semibold text-ink">{t}</p>
                <p className="mt-0.5 text-[0.9rem] text-muted">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* what you get — visual grid, one line each */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
        <h2 className="text-center font-serif text-3xl font-medium text-ink sm:text-4xl">Everything the rule wants. <span className="mkt-accent">Nothing you have to do.</span></h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            [I.licence, "Licence page", "Your drug licence, published exactly as required."],
            [I.user, "Pharmacist profile", "Name, registration number, photo."],
            [I.search, "Searchable stock", "Thousands of medicines, found in seconds."],
            [I.hospital, "Hospital pricing", "PTR / PTC transparency built in."],
            [I.qr, "Counter QR", "Print it. Patients scan it. Done."],
            [I.whatsapp, "Weekly updates", "WhatsApp your stock export — we handle the rest."],
          ].map(([icon, t, d]) => (
            <div key={t as string} className="card flex items-start gap-4 rounded-2xl p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black text-white">{icon}</span>
              <div>
                <p className="font-semibold text-ink">{t}</p>
                <p className="mt-0.5 text-[0.88rem] text-muted">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* search demo visual — proof, not words */}
      <section className="border-y border-black/10 bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:py-16">
          <div>
            <h2 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">Even 1,000+ medicines.<br />Patients find theirs in seconds.</h2>
            <p className="mt-4 max-w-md text-lg text-muted">Type. Tap. Done — stock, price, availability. Live for your store within 24 hours.</p>
            <a target="_blank" rel="noopener" href="https://aarogya.meds.overdo.ai/" className="mt-6 inline-block rounded-full bg-black px-7 py-3.5 text-sm font-bold text-white transition hover:bg-neutral-800">
              Try the live demo →
            </a>
          </div>
          <div className="relative mx-auto w-full max-w-[280px]">
            <div className="overflow-hidden rounded-[2.2rem] border-[6px] border-ink shadow-[0_30px_70px_-24px_rgba(0,0,0,0.4)]">
              <img src="/demo-phone-search.png" alt="Searching medicines on the pharmacy website" className="w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* price — big, visual, relief */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">Custom websites quote ₹1,00,000</p>
          <div className="mt-5 inline-flex flex-col items-center rounded-[2rem] border-2 border-black bg-white px-12 py-9 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.25)]">
            <span className="rounded-full bg-red-600 px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">90% off</span>
            <p className="mt-3 font-serif text-6xl font-semibold text-ink sm:text-7xl">₹9,999</p>
            <p className="mt-1.5 text-sm font-medium text-muted">one-time · everything included</p>
          </div>
          <p className="mt-5 text-sm text-muted">Preview first. Pay only if you love it.</p>
        </div>
      </section>

      {/* steps — minimal */}
      <section className="border-y border-black/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              ["1", "30 seconds", "Name, number, store, city. Below."],
              ["2", "Within 24 hours", "We WhatsApp your preview link."],
              ["3", "Your call", "Love it? It's live. Don't? It's free."],
            ].map(([n, t, d]) => (
              <div key={n} className="text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-black font-serif text-lg font-bold text-white">{n}</span>
                <p className="mt-3 font-serif text-xl font-semibold text-ink">{t}</p>
                <p className="mt-1 text-[0.92rem] text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* the form */}
      <section id="preview" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="text-center font-serif text-3xl font-medium text-ink sm:text-4xl">Get your free preview</h2>
          <p className="mt-2.5 text-center text-muted">Thirty seconds. Never think about this rule again.</p>
          <div className="card mt-7 rounded-2xl p-6 sm:p-8">
            <LeadForm />
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-black/10 bg-black py-9 text-white/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-5 sm:px-8">
          <span className="flex items-center gap-2.5">
            <img src="/overdo-logo.svg" alt="" className="h-[33px] w-[33px] invert self-center" />
            <span className="flex flex-col justify-center">
              <span className="font-serif text-[21px] font-bold leading-[0.95] text-white">meds<span className="text-amber-400">.</span></span>
              <span className="mt-px whitespace-nowrap text-[8px] font-medium uppercase leading-none tracking-[0.21em] text-white/50">by overdo.ai</span>
            </span>
          </span>
          <p className="max-w-md text-xs leading-relaxed">
            Built to the UP FSDA pharmacy-website directions reported under circular FSDA/OC/2026-27/3208.
            Confirm the signed order with your district drug inspector.
          </p>
        </div>
      </footer>
    </>
  );
}
