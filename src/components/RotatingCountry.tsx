"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { countries } from "@/lib/data";

export default function RotatingCountry() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % countries.length), 2000);
    return () => clearInterval(t);
  }, [paused]);

  const c = countries[i];
  return (
    <Link href={`/countries/${c.slug}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="inline-block text-ocean transition hover:text-stamp">
      <span key={c.slug} className="inline-flex animate-rise items-center gap-3 align-middle">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`https://flagcdn.com/w80/${c.code}.png`} alt="" className="h-8 w-12 rounded object-cover shadow-md ring-1 ring-black/10 sm:h-12 sm:w-[4.5rem]" />
        {c.name}
      </span>
    </Link>
  );
}
