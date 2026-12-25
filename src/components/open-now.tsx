"use client";

import { useEffect, useState } from "react";
import type { HoursRule } from "@/lib/tenant-types";

function isOpenNow(d: Date, rule: HoursRule) {
  const day = d.getDay(); // 0 = Sunday
  const mins = d.getHours() * 60 + d.getMinutes();
  const [open, close] = day === 0 ? rule.sun : rule.def;
  return mins >= open && mins < close;
}

export function OpenNowBadge({ rule }: { rule: HoursRule }) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const tick = () => setOpen(isOpenNow(new Date(), rule));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [rule]);

  if (open === null) return <span className="inline-block h-6 w-24" aria-hidden />;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] ${
        open ? "bg-emerald-400/20 text-emerald-100" : "bg-red-400/20 text-red-100"
      }`}
    >
      <span className={`relative flex h-2 w-2`}>
        {open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-emerald-300" : "bg-red-300"}`} />
      </span>
      {open ? "Open now" : "Closed now"}
    </span>
  );
}
