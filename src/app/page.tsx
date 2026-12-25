import { headers } from "next/headers";
import type { Metadata } from "next";
import { getTenant, tenantExists } from "@/lib/tenants";
import { MarketingPage } from "@/components/marketing";
import { StockTable } from "@/components/stock-table";
import { InventoryExplorer } from "@/components/inventory-explorer";
import { Reveal } from "@/components/reveal";
import { OpenNowBadge } from "@/components/open-now";
import { Accordion } from "@/components/faq";
import { MobileActionBar } from "@/components/action-bar";

function SectionHeading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 leading-relaxed text-muted">{sub}</p>}
    </div>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const h = await headers();
  const slug = h.get("x-tenant") ?? "";
  if (!tenantExists(slug)) {
    return {
      title: "Your pharmacy website for ₹9,999 — UP FSDA compliance · meds.overdo.ai",
      description: "The UP FSDA directions require every pharmacy in Uttar Pradesh to publish licence, pharmacist, stock and prices online by 1 Nov 2026. Get your compliant website — free preview first.",
      robots: { index: true, follow: true },
    };
  }
  const { pharmacy } = getTenant(slug);
  return {
    title: `${pharmacy.registeredName} — Licensed pharmacy, Uttar Pradesh`,
    description: `Licensed retail pharmacy in ${pharmacy.serviceArea}. Drug licence details, registered pharmacist credentials, weekly-updated medicine availability and prices — published as directed by the Uttar Pradesh Food Safety and Drug Administration.`,
    robots: { index: true, follow: true },
  };
}

export default async function Home() {
  const h = await headers();
  const slug = h.get("x-tenant") ?? "";
  if (!tenantExists(slug)) return <MarketingPage />;
  const tenant = getTenant(slug);
  const { pharmacy, pharmacist, stock, complianceNotes } = tenant;
  return (
    <>
      {/* ============ HEADER ============ */}
      <header className="sticky top-0 z-50 border-b hairline bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pine text-lg font-bold text-white" aria-hidden>✚</span>
            <span className="leading-tight">
              <span className="block font-serif text-lg font-semibold text-ink">{pharmacy.tradeName}</span>
              <span className="hidden text-[0.62rem] font-medium uppercase tracking-[0.22em] text-muted min-[420px]:block">
                Licensed pharmacy · Uttar Pradesh
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-[0.8rem] font-medium text-muted md:flex" aria-label="Sections">
            <a className="hover:text-pine" href="#licence">Licence</a>
            <a className="hover:text-pine" href="#pharmacist">Pharmacist</a>
            <a className="hover:text-pine" href="#stock">Stock &amp; prices</a>
            <a className="hover:text-pine" href="#hospital">Hospital pricing</a>
            <a className="hover:text-pine" href="#contact">Contact</a>
          </nav>
          <a
            href={pharmacy.phoneHref}
            className="shrink-0 rounded-full bg-pine px-4 py-2.5 text-[0.8rem] font-semibold text-white transition-colors hover:bg-pine-deep sm:px-5"
          >
            <span className="sm:hidden">Call</span><span className="hidden sm:inline">Call the store</span>
          </a>
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section id="top" className="hero-band text-white">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 lg:pb-20 lg:pt-20">
          <div className="flex flex-wrap items-center gap-3">
            <p className="tag inline-block rounded-full border border-white/25 px-4 py-1.5 text-white/85">
              Drug licence {pharmacy.drugLicenceNumber}
            </p>
            <OpenNowBadge rule={pharmacy.hoursRule} />
          </div>
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
          <h1 className="mt-6 max-w-2xl font-serif text-4xl font-medium leading-[1.1] sm:text-5xl lg:text-6xl">
            {pharmacy.registeredName}
          </h1>
          <p className="mt-5 max-w-xl text-lg font-light leading-relaxed text-white/80">
            A licensed retail pharmacy serving {pharmacy.serviceArea} — medicines
            dispensed only under a registered pharmacist, with licence details, stock and
            prices published here as directed by the Uttar Pradesh Food Safety and Drug
            Administration.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#stock" className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-pine-deep transition-colors hover:bg-mint">
              Check medicine availability
            </a>
            <a href={pharmacy.whatsapp} className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
              WhatsApp the pharmacist
            </a>
          </div>
          <div className="mt-10 grid gap-x-10 gap-y-3 text-sm text-white/75 sm:grid-cols-2">
            <p><span className="font-semibold text-white">Hours:</span> {pharmacy.hoursShort}</p>
            <p><span className="font-semibold text-white">Stock updated:</span> {pharmacy.stockLastUpdated}</p>
            <p><span className="font-semibold text-white">Pharmacist on duty:</span> all opening hours</p>
          </div>
          </div>
          <Reveal delay={250} className="hidden lg:block">
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] border border-white/20 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]">
                <img
                  src="/medicines-macro.jpg"
                  alt="Medicines in blister packs at the pharmacy"
                  className="aspect-[5/4] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/50 via-transparent to-transparent" aria-hidden />
              </div>
              <div className="absolute -bottom-5 left-6 rounded-xl bg-white px-5 py-3 shadow-xl">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted">Dispensed under supervision</p>
                <p className="font-serif text-lg font-medium text-pine">Registered pharmacist, always</p>
              </div>
            </div>
          </Reveal>
          </div>
        </div>
      </section>

      {/* ============ LICENCE & IDENTITY ============ */}
      <section id="licence" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          title="Licence and store identity"
          sub="Published exactly as recorded on the drug licence, as the UP FSDA directions require. Verify any pharmacy you buy from the same way."
        />
        <div className="card overflow-hidden rounded-2xl">
          <div className="licence-strip flex flex-wrap items-center justify-between gap-3 border-b hairline bg-mint/50 px-6 py-4">
            <p className="tag text-pine">Retail drug licence</p>
            <p className="text-sm text-muted">Valid up to <span className="font-semibold text-ink">{pharmacy.licenceValidUpto}</span></p>
          </div>
          <dl className="grid gap-x-8 gap-y-6 px-6 py-7 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Registered pharmacy name", pharmacy.registeredName],
              ["Drug licence number", pharmacy.drugLicenceNumber],
              ["Licence type", pharmacy.licenceType],
              ["Licence holder", pharmacy.licenceHolder],
              ["GSTIN", pharmacy.gstin],
              ["Licensed premises", pharmacy.address],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted">{k}</dt>
                <dd className="mt-1.5 font-medium leading-snug text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ============ PHARMACIST ============ */}
      <section id="pharmacist" className="border-y hairline bg-mint/40">
        <div className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 lg:py-20">
          <SectionHeading
            title="The pharmacist behind the counter"
            sub="Every sale is supervised by the registered pharmacist named below — a disclosure the FSDA directions make mandatory, and good practice regardless."
          />
          <div className="card flex flex-col gap-8 rounded-2xl p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="mx-auto w-40 shrink-0 overflow-hidden rounded-2xl border hairline sm:mx-0 sm:w-48">
              {/* Template placeholder — replace public/pharmacist.svg with a real recent photograph */}
              <img src="/pharmacist.svg" alt={`Photograph of ${pharmacist.fullName}, registered pharmacist`} className="h-auto w-full" />
            </div>
            <div className="text-center sm:text-left">
              <h3 className="font-serif text-2xl font-medium text-ink sm:text-3xl">{pharmacist.fullName}</h3>
              <p className="mt-2 text-muted">{pharmacist.qualification}</p>
              <dl className="mt-5 grid gap-4 text-left sm:grid-cols-2">
                <div className="rounded-xl bg-mint/60 px-5 py-4">
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-pine">Registration number</dt>
                  <dd className="mt-1 font-semibold text-ink">{pharmacist.registrationNumber}</dd>
                </div>
                <div className="rounded-xl bg-mint/60 px-5 py-4">
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-pine">On duty</dt>
                  <dd className="mt-1 font-semibold text-ink">{pharmacist.onDutyHours}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ============ STOCK & PRICES ============ */}
      <section id="stock" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 lg:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">Medicine availability and prices</h2>
            <p className="mt-3 leading-relaxed text-muted">
              {pharmacy.updateFrequency} Prices shown are the maximum retail price printed on
              the pack — we never sell above MRP.
            </p>
          </div>
          <p className="rounded-full border border-pine/30 bg-mint px-5 py-2.5 text-sm font-semibold text-pine">
            Last updated · {pharmacy.stockLastUpdated}
          </p>
        </div>
        <InventoryExplorer items={stock} />
        <p className="mt-5 text-sm leading-relaxed text-muted">
          Availability changes through the day. If a medicine shows as out of stock — or is not
          listed — call or WhatsApp before visiting; we can usually arrange it within a day.
        </p>
      </section>

      {/* ============ HOSPITAL / IN-PATIENT PRICING ============ */}
      <section id="hospital" className="border-y hairline bg-mint/40">
        <div className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 lg:py-20">
          <SectionHeading
            title="Hospital and in-patient price transparency"
            sub="For medicines supplied to in-patients, the FSDA directions expect disclosure of the Price to Retailer (PTR) and Price to Consumer (PTC) alongside MRP — so patients can see exactly what the pharmacy paid and what it charged."
          />
          <StockTable items={stock.filter((i) => i.ptr != null).slice(0, 25)} hospitalMode />
          <p className="mt-3 text-sm text-muted">
            Showing a sample of the full disclosure — the complete searchable list with PTR/PTC for every
            medicine is published in the stock section above and at the counter.
          </p>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">
            PTR is the price at which the pharmacy procures the medicine; PTC is the price billed
            to the patient. These figures are published for transparency under the FSDA directions
            and sit alongside — not in place of — the MRP and NPPA price-control framework.
          </p>
        </div>
      </section>

      {/* ============ PRACTICE + GRIEVANCE ============ */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <SectionHeading
          title="How this store practises"
          sub="The questions patients actually ask — answered honestly. Tap any of them."
        />
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_0.75fr]">
          <Accordion
            items={complianceNotes.map((n) => ({ q: n.title, a: n.text })).concat([
              {
                q: "Can I check availability before visiting?",
                a: "Yes — that is exactly what this page is for. Search the stock list above, or WhatsApp a photo of your prescription and the pharmacist will confirm what is in stock before you set out.",
              },
              {
                q: "Are online prices the same as counter prices?",
                a: "The prices shown are the MRP printed on the pack. You never pay more than MRP here — most items are billed below it. Hospital in-patient billing shows the exact PTC charged.",
              },
            ])}
          />
          <Reveal delay={200} className="hidden lg:block">
            <div className="overflow-hidden rounded-[2rem] border hairline shadow-lg">
              <img
                src="/medicines-flat.jpg"
                alt="Medicines checked and organised at the pharmacy counter"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ CONTACT / COUNTER QR ============ */}
      <section id="contact" className="hero-band scroll-mt-24 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
          <div>
            <h2 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">Visit, call, or scan at the counter</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-white/80">
              {pharmacy.address}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <a href={pharmacy.phoneHref} className="rounded-2xl border border-white/20 p-5 transition-colors hover:bg-white/10">
                <p className="tag text-white/60">Phone</p>
                <p className="mt-1.5 font-semibold">{pharmacy.phone}</p>
              </a>
              <a href={pharmacy.whatsapp} className="rounded-2xl border border-white/20 p-5 transition-colors hover:bg-white/10">
                <p className="tag text-white/60">WhatsApp</p>
                <p className="mt-1.5 font-semibold">Message the store</p>
              </a>
              <a href={`mailto:${pharmacy.email}`} className="rounded-2xl border border-white/20 p-5 transition-colors hover:bg-white/10">
                <p className="tag text-white/60">Email — also for grievances</p>
                <p className="mt-1.5 font-semibold">{pharmacy.email}</p>
              </a>
              <div className="rounded-2xl border border-white/20 p-5">
                <p className="tag text-white/60">Opening hours</p>
                {pharmacy.hours.map((h) => (
                  <p key={h.days} className="mt-1.5 text-sm"><span className="font-semibold">{h.days}:</span> {h.time}</p>
                ))}
              </div>
            </div>
          </div>
          <div className="mx-auto text-center">
            {/* Counter QR — the FSDA directions expect this URL scannable at the pharmacy counter */}
            <div className="inline-block rounded-2xl bg-white p-6 shadow-2xl">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(tenant.siteUrl)}`}
                alt="QR code linking to this pharmacy website — display at the counter"
                className="h-52 w-52"
              />
            </div>
            <p className="mx-auto mt-4 max-w-xs text-sm text-white/70">
              Print and display this QR at the pharmacy counter so patients can open this page —
              licence, pharmacist, stock, and prices — while they wait.
            </p>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t hairline bg-pine-deep py-10 text-white/70">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div className="max-w-md">
              <p className="font-serif text-lg font-semibold text-white">{pharmacy.registeredName}</p>
              <p className="mt-2 text-sm leading-relaxed">
                Drug licence {pharmacy.drugLicenceNumber} · Licensed premises: {pharmacy.address}
              </p>
            </div>
            <div className="text-sm">
              <p>Stock and prices last updated: <span className="font-semibold text-white">{pharmacy.stockLastUpdated}</span></p>
              <p className="mt-1.5">Updated weekly as directed by the UP FSDA.</p>
            </div>
          </div>
          <div className="mt-8 border-t border-white/15 pt-6 text-xs leading-relaxed">
            <p>
              This website publishes the disclosures described in the UP Food Safety and Drug
              Administration pharmacy-website directions reported under circular FSDA/OC/2026-27/3208.
              It is information for patients, not a substitute for medical advice — always consult a
              registered medical practitioner or the pharmacist before taking any medicine. Medicines
              listed here are not offered for online sale.
            </p>
          </div>
        </div>
      </footer>

      {/* sticky mobile call/whatsapp bar */}
      <MobileActionBar phoneHref={pharmacy.phoneHref} whatsapp={pharmacy.whatsapp} />
      <div className="h-14 md:hidden" aria-hidden />
    </>
  );
}
