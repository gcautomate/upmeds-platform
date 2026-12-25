"use client";

import { useMemo, useState } from "react";
import type { StockItem } from "@/lib/tenant-types";

function inr(n: number) {
  return "\u20B9" + n.toFixed(n % 1 === 0 ? 0 : 1);
}

const PER_PAGE = 10;

export function InventoryExplorer({ items }: { items: StockItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [page, setPage] = useState(1);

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
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const go = (p: number) => {
    setPage(Math.max(1, Math.min(totalPages, p)));
  };

  // compact page list: 1 … c-1 c c+1 … last
  const pageList = useMemo(() => {
    const out: (number | "…")[] = [];
    const push = (v: number | "…") => { if (out[out.length - 1] !== v) out.push(v); };
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - current) <= 1) push(i);
      else push("…");
    }
    return out;
  }, [totalPages, current]);

  return (
    <div>
      {/* search — the primary interface */}
      <div className="relative">
        <svg className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-muted" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          placeholder="Search medicine, salt, or maker — e.g. Dolo, cipla"
          className="w-full rounded-2xl border border-pine/25 bg-white py-4 pl-13 pr-5 text-[0.95rem] text-ink shadow-sm outline-none transition focus:border-pine focus:ring-2 focus:ring-pine/20"
          aria-label="Search medicines"
        />
      </div>

      {/* category chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          onClick={() => { setCategory(null); setPage(1); }}
          className={`rounded-full px-4 py-1.5 text-[0.78rem] font-semibold transition ${!category ? "bg-pine text-white" : "border hairline bg-white text-muted hover:border-pine/40 hover:text-pine"}`}
        >
          All · {items.length.toLocaleString("en-IN")}
        </button>
        {categories.map(([c, n]) => (
          <button
            key={c}
            onClick={() => { setCategory(category === c ? null : c); setPage(1); }}
            className={`rounded-full px-4 py-1.5 text-[0.78rem] font-semibold transition ${category === c ? "bg-pine text-white" : "border hairline bg-white text-muted hover:border-pine/40 hover:text-pine"}`}
          >
            {c} · {n}
          </button>
        ))}
      </div>

      {/* status line */}
      <p className="mt-5 text-sm text-muted" aria-live="polite">
        <span className="font-semibold text-ink">{filtered.length.toLocaleString("en-IN")}</span>{" "}medicines
        {query && <> matching <span className="font-semibold text-ink">&ldquo;{query}&rdquo;</span></>}
        {" · "}<span className="font-semibold text-emerald-700">{inStockCount.toLocaleString("en-IN")} in stock</span>
      </p>

      {/* paginated table — scrolls sideways on narrow screens, never endless */}
      <div className="mt-4 overflow-x-auto rounded-2xl border hairline bg-white">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b hairline bg-mint/40 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-pine">
              <th className="px-5 py-3">Medicine</th>
              <th className="px-4 py-3">Salt / composition</th>
              <th className="px-4 py-3">Manufacturer</th>
              <th className="px-4 py-3">Availability</th>
              <th className="px-5 py-3 text-right">MRP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.06]">
            {visible.map((it, i) => (
              <tr key={it.brand + it.pack + i} className="transition-colors hover:bg-mint/20">
                <td className="px-5 py-3">
                  <p className="font-medium text-ink">{it.brand}</p>
                  <p className="text-[0.78rem] text-muted">{it.pack}</p>
                </td>
                <td className="px-4 py-3 text-[0.88rem] text-muted">{it.generic}</td>
                <td className="px-4 py-3 text-[0.88rem] text-muted">{it.manufacturer}</td>
                <td className="px-4 py-3">
                  <span className={`inline-block rounded-full px-3 py-1 text-[0.66rem] font-bold uppercase tracking-wide ${it.inStock ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
                    {it.inStock ? "In stock" : "Out of stock"}
                  </span>
                </td>
                <td className="px-5 py-3 text-right font-semibold text-ink">{inr(it.mrp)}</td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-muted">
                  Nothing matches — call or WhatsApp the store; unlisted medicines can usually be arranged within a day.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* pagination */}
      {totalPages > 1 && (
        <nav className="mt-4 flex flex-wrap items-center justify-center gap-1.5" aria-label="Inventory pages">
          <button
            onClick={() => go(current - 1)}
            disabled={current === 1}
            className="rounded-lg border hairline bg-white px-4 py-2 text-sm font-semibold text-pine transition enabled:hover:bg-mint/50 disabled:opacity-40"
          >
            ← Prev
          </button>
          {pageList.map((p, i) =>
            p === "…" ? (
              <span key={"e" + i} className="px-1.5 text-muted">…</span>
            ) : (
              <button
                key={p}
                onClick={() => go(p)}
                className={`min-w-9 rounded-lg px-3 py-2 text-sm font-semibold transition ${p === current ? "bg-pine text-white" : "border hairline bg-white text-muted hover:bg-mint/50 hover:text-pine"}`}
                aria-current={p === current ? "page" : undefined}
              >
                {p}
              </button>
            )
          )}
          <button
            onClick={() => go(current + 1)}
            disabled={current === totalPages}
            className="rounded-lg border hairline bg-white px-4 py-2 text-sm font-semibold text-pine transition enabled:hover:bg-mint/50 disabled:opacity-40"
          >
            Next →
          </button>
        </nav>
      )}
      <p className="mt-2 text-center text-[0.78rem] text-muted">
        Page {current} of {totalPages} · {PER_PAGE} medicines per page
      </p>
    </div>
  );
}
