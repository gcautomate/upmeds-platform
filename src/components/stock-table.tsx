"use client";

import { useMemo, useState } from "react";
import type { StockItem } from "@/lib/tenant-types";

function inr(n: number) {
  return "₹" + n.toFixed(2).replace(/\.00$/, "");
}

export function StockTable({ items, hospitalMode }: { items: StockItem[]; hospitalMode?: boolean }) {
  const [q, setQ] = useState("");
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return items;
    return items.filter(
      (i) =>
        i.brand.toLowerCase().includes(needle) ||
        i.generic.toLowerCase().includes(needle) ||
        i.manufacturer.toLowerCase().includes(needle)
    );
  }, [q, items]);

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by medicine, salt, or manufacturer"
          aria-label="Search medicines"
          className="stock-search w-full max-w-md rounded-full px-5 py-3 text-[0.95rem]"
        />
        <p className="text-sm text-muted" role="status">
          {rows.length} of {items.length} items
        </p>
      </div>

      <div className="card overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[640px] border-collapse text-left text-[0.92rem]">
          <thead>
            <tr className="border-b hairline bg-mint/60 text-[0.72rem] uppercase tracking-[0.12em] text-muted">
              <th className="px-5 py-3.5 font-semibold">Medicine</th>
              <th className="px-4 py-3.5 font-semibold">Generic / salt</th>
              <th className="hidden px-4 py-3.5 font-semibold md:table-cell">Manufacturer</th>
              <th className="px-4 py-3.5 font-semibold">Availability</th>
              <th className="px-4 py-3.5 text-right font-semibold">MRP</th>
              {hospitalMode && (
                <>
                  <th className="px-4 py-3.5 text-right font-semibold">PTR</th>
                  <th className="px-4 py-3.5 text-right font-semibold">PTC</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((i) => (
              <tr key={i.brand} className="border-b hairline last:border-0 hover:bg-mint/30">
                <td className="px-5 py-3.5">
                  <span className="font-medium text-ink">{i.brand}</span>
                  <span className="block text-xs text-muted">{i.pack}</span>
                </td>
                <td className="px-4 py-3.5 text-muted">{i.generic}</td>
                <td className="hidden px-4 py-3.5 text-muted md:table-cell">{i.manufacturer}</td>
                <td className="px-4 py-3.5">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[0.72rem] font-semibold ${
                      i.inStock ? "stock-yes" : "stock-no"
                    }`}
                  >
                    {i.inStock ? "In stock" : "Out of stock"}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-right font-medium tabular-nums">{inr(i.mrp)}</td>
                {hospitalMode && (
                  <>
                    <td className="px-4 py-3.5 text-right tabular-nums text-muted">{i.ptr != null ? inr(i.ptr) : "—"}</td>
                    <td className="px-4 py-3.5 text-right tabular-nums font-medium">{i.ptc != null ? inr(i.ptc) : "—"}</td>
                  </>
                )}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={hospitalMode ? 7 : 5} className="px-5 py-10 text-center text-muted">
                  Nothing matches this search. Ask at the counter — not every item is listed online yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
