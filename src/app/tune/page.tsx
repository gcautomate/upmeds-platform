"use client";

import { useState } from "react";

export default function TunePage() {
  const [iconSize, setIconSize] = useState(32);
  const [medsSize, setMedsSize] = useState(20);
  const [gap, setGap] = useState(1); // vertical gap px between meds and byline
  const [bySize, setBySize] = useState(8);
  const [tracking, setTracking] = useState(21); // letterspacing in 0.01em units
  const [offset, setOffset] = useState(0); // horizontal offset of byline, px
  const [iconGap, setIconGap] = useState(8);
  const [nudge, setNudge] = useState(0);
  const [sent, setSent] = useState(false);

  const settings = { iconSize, medsSize, gap, bySize, tracking, offset, iconGap, nudge };

  async function send() {
    try {
      await fetch("/api/tune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
    } catch {}
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  }

  const Slider = ({ label, val, set, min, max, unit }: { label: string; val: number; set: (n: number) => void; min: number; max: number; unit: string }) => (
    <label className="block rounded-xl border border-black/10 bg-white p-4">
      <span className="flex items-center justify-between text-sm font-semibold text-ink">
        {label}
        <span className="rounded-md bg-black px-2 py-0.5 text-xs font-bold text-white">{val}{unit}</span>
      </span>
      <input type="range" min={min} max={max} value={val} onChange={(e) => set(Number(e.target.value))} className="mt-3 w-full accent-black" />
    </label>
  );

  return (
    <div className="min-h-screen bg-[#faf8f4] px-4 py-6 font-sans">
      <p className="text-center text-xs font-bold uppercase tracking-widest text-muted">Tune the lockup — then tap send</p>
      <p className="mt-1 text-center text-[0.7rem] text-muted">Text is always auto-centered with the icon, at any size.</p>

      {/* live preview — light + dark */}
      <div className="mx-auto mt-5 max-w-md">
        <div className="rounded-2xl bg-white p-8 shadow-sm border border-black/10">
          <span className="flex items-center" style={{ gap: iconGap }}>
            <img src="/overdo-logo.svg" alt="" style={{ width: iconSize, height: iconSize }} className="self-center" />
            <span className="flex flex-col justify-center" style={{ transform: `translateY(${nudge}px)` }}>
              <span className="font-serif font-bold text-ink" style={{ fontSize: medsSize, lineHeight: 0.95 }}>
                meds<span className="mkt-accent">.</span>
              </span>
              <span className="whitespace-nowrap font-medium uppercase text-muted" style={{ fontSize: bySize, letterSpacing: tracking / 100 + "em", marginTop: gap, marginLeft: offset, lineHeight: 1 }}>
                by overdo.ai
              </span>
            </span>
          </span>
        </div>
        <div className="mt-3 rounded-2xl bg-black p-8">
          <span className="flex items-center" style={{ gap: iconGap }}>
            <img src="/overdo-logo.svg" alt="" style={{ width: iconSize, height: iconSize }} className="invert self-center" />
            <span className="flex flex-col justify-center" style={{ transform: `translateY(${nudge}px)` }}>
              <span className="font-serif font-bold text-white" style={{ fontSize: medsSize, lineHeight: 0.95 }}>
                meds<span style={{ color: "#fbbf24" }}>.</span>
              </span>
              <span className="whitespace-nowrap font-medium uppercase text-white/50" style={{ fontSize: bySize, letterSpacing: tracking / 100 + "em", marginTop: gap, marginLeft: offset, lineHeight: 1 }}>
                by overdo.ai
              </span>
            </span>
          </span>
        </div>
      </div>

      {/* sliders */}
      <div className="mx-auto mt-6 grid max-w-md gap-3">
        <Slider label="Icon size" val={iconSize} set={setIconSize} min={20} max={48} unit="px" />
        <Slider label='"meds" font size' val={medsSize} set={setMedsSize} min={14} max={32} unit="px" />
        <Slider label="Vertical gap between meds and by-line" val={gap} set={setGap} min={-2} max={10} unit="px" />
        <Slider label='"by overdo.ai" SIZE' val={bySize} set={setBySize} min={5} max={14} unit="px" />
        <Slider label='"by overdo.ai" letter spacing' val={tracking} set={setTracking} min={0} max={45} unit="%em" />
        <Slider label='"by overdo.ai" shift right' val={offset} set={setOffset} min={-10} max={60} unit="px" />
        <Slider label="Space between icon and text" val={iconGap} set={setIconGap} min={2} max={20} unit="px" />
        <Slider label="Text up/down nudge (if centering looks off)" val={nudge} set={setNudge} min={-8} max={8} unit="px" />
      </div>

      <button onClick={send} className="mx-auto mt-6 block w-full max-w-md rounded-full bg-black py-4 text-center text-sm font-bold text-white">
        {sent ? "✓ Settings sent — tell Devin" : "Send these settings"}
      </button>
      <p className="mx-auto mt-3 max-w-md text-center font-mono text-[0.7rem] text-muted">
        {JSON.stringify(settings)}
      </p>
    </div>
  );
}
