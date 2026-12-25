"use client";

import { useMemo, useState } from "react";
import type { StockItem } from "@/lib/tenant-types";

function inr(n: number) {
  return "₹" + n.toFixed(n % 1 === 0 ? 0 : 1);
}

const PAGE = 60;

export function InventoryExplorer({ items }: { items: StockItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const it of items) {
      const c = it.category ?? "Other";
      counts.set(c, (counts.get(c) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (category && (it.category ?? "Other") !== category) return false;
      if (!q) return true;
      return (
        it.brand.toLowerCase().includes(q) ||
        it.generic.toLowerCase().includes(q) ||
        it.manufacturer.toLowerCase().includes(q)
      );
    });
  }, [items, query, category]);

  const inStockCount = useMemo(() => filtered.filter((i) => i.inStock).length, [filtered]);
  const visible = showAll || query ? filtered.slice(0, 400) : filtered.slice(0, PAGE);

  return (
    <div>
      {/* search — the primary interface */}
      <div className="relative">
        <svg className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-muted" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setShowAll(false); }}
          placeholder="Type a medicine, salt, or manufacturer — e.g. Dolo, azithromycin, Cipla"
          className="w-full rounded-2xl border border-pine/25 bg-white py-4 pl-13 pr-5 text-[0.95rem] text-ink shadow-sm outline-none transition focus:border-pine focus:ring-2 focus:ring-pine/20"
          aria-label="Search medicines"
        />
      </div>

      {/* category chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          onClick={() => { setCategory(null); setShowAll(false); }}
          className={`rounded-full px-4 py-1.5 text-[0.78rem] font-semibold transition ${!category ? "bg-pine text-white" : "border hairline bg-white text-muted hover:border-pine/40 hover:text-pine"}`}
        >
          All · {items.length}
        </button>
        {categories.map(([c, n]) => (
          <button
            key={c}
            onClick={() => { setCategory(category === c ? null : c); setShowAll(false); }}
            className={`rounded-full px-4 py-1.5 text-[0.78rem] font-semibold transition ${category === c ? "bg-pine text-white" : "border hairline bg-white text-muted hover:border-pine/40 hover:text-pine"}`}
          >
            {c} · {n}
          </button>
        ))}
      </div>

      {/* status line */}
      <p className="mt-5 text-sm text-muted" aria-live="polite">
        <span className="font-semibold text-ink">{filtered.length.toLocaleString("en-IN")}</span> medicines
        {query && <> matching <span className="font-semibold text-ink">&ldquo;{query}&rdquo;</span></>}
        {" · "}<span className="font-semibold text-emerald-700">{inStockCount.toLocaleString("en-IN")} in stock</span>
      </p>

      {/* results */}
      <ul className="mt-4 divide-y divide-black/[0.06] overflow-hidden rounded-2xl border hairline bg-white">
        {visible.map((it, i) => (
          <li key={it.brand + it.pack + i} className="flex flex-wrap items-center gap-x-5 gap-y-1 px-5 py-3.5">
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-ink">
                {it.brand} <span className="font-normal text-muted">· {it.pack}</span>
              </p>
              <p className="truncate text-[0.82rem] text-muted">{it.generic} — {it.manufacturer}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wide ${it.inStock ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
              {it.inStock ? "In stock" : "Out of stock"}
            </span>
            <span className="w-16 text-right font-semibold text-ink">{inr(it.mrp)}</span>
          </li>
        ))}
        {visible.length === 0 && (
          <li className="px-5 py-10 text-center text-muted">
            Nothing matches — call or WhatsApp the store; unlisted medicines can usually be arranged within a day.
          </li>
        )}
      </ul>

      {!query && filtered.length > PAGE && !showAll && (
        <button
          onClick={() => setShowAll(true)}
          className="mt-4 w-full rounded-xl border hairline bg-white py-3 text-sm font-semibold text-pine transition hover:bg-mint/50"
        >
          Show all {filtered.length.toLocaleString("en-IN")} medicines
        </button>
      )}
      {query && filtered.length > 400 && (
        <p className="mt-3 text-center text-sm text-muted">Showing first 400 — keep typing to narrow down.</p>
      )}
    </div>
  );
}
