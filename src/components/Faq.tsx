"use client";
import Icon from "./Icon";
import { useState } from "react";

export default function Faq({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map(([q, a], i) => {
        const on = open === i;
        return (
          <div key={q} className={`rounded-xl border bg-white transition duration-200 ${on ? "border-ocean shadow-md" : "border-line hover:border-ocean"}`}>
            <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium" aria-expanded={on} onClick={() => setOpen(on ? null : i)}>
              {q}<Icon name="chevron" className={`h-5 w-5 shrink-0 text-ocean transition-transform duration-300 ${on ? "rotate-180" : ""}`} />
            </button>
            <div className={`grid transition-all duration-300 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden"><p className="px-5 pb-4 text-mute">{a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
