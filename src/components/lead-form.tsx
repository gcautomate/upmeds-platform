"use client";

import { useState } from "react";

// Fields map 1:1 to the store-template data schema — a submission can
// auto-generate the pharmacy's preview site without human retyping.
export function LeadForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [form, setForm] = useState({
    ownerName: "",
    phone: "",
    storeName: "",
    city: "",
    licenceNumber: "",
    address: "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <p className="font-serif text-2xl font-medium text-pine">Preview request received.</p>
        <p className="mt-3 leading-relaxed text-muted">
          Your free website preview for <span className="font-semibold text-ink">{form.storeName}</span> is
          being prepared. We will call or WhatsApp you at <span className="font-semibold text-ink">{form.phone}</span> shortly
          with your preview link — usually the same day.
        </p>
      </div>
    );
  }

  const input =
    "w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[0.95rem] text-ink outline-none transition focus:border-pine focus:ring-2 focus:ring-pine/20";

  return (
    <form onSubmit={submit} className="grid gap-3.5">
      <div className="grid gap-3.5 sm:grid-cols-2">
        <input required value={form.ownerName} onChange={set("ownerName")} placeholder="Your name" className={input} aria-label="Your name" />
        <input required type="tel" pattern="[0-9+ -]{10,15}" value={form.phone} onChange={set("phone")} placeholder="Mobile / WhatsApp number" className={input} aria-label="Mobile number" />
      </div>
      <input required value={form.storeName} onChange={set("storeName")} placeholder="Pharmacy / medical store name" className={input} aria-label="Store name" />
      <div className="grid gap-3.5 sm:grid-cols-2">
        <input required value={form.city} onChange={set("city")} placeholder="City" className={input} aria-label="City" />
        <input value={form.licenceNumber} onChange={set("licenceNumber")} placeholder="Drug licence no. (optional)" className={input} aria-label="Drug licence number" />
      </div>
      <input value={form.address} onChange={set("address")} placeholder="Shop address (optional)" className={input} aria-label="Shop address" />
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-1 rounded-full bg-black px-8 py-4 text-[0.95rem] font-bold text-white transition hover:bg-neutral-800 disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Get my free website preview →"}
      </button>
      {state === "error" && <p className="text-sm text-red-600">Something went wrong — please WhatsApp us instead.</p>}
      <p className="text-center text-[0.78rem] text-muted">No payment needed for the preview. We never share your details.</p>
    </form>
  );
}
