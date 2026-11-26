"use client";
import Icon from "@/components/Icon";
import { useState } from "react";
import CountryCard from "@/components/CountryCard";
import { groups, byGroup } from "@/lib/data";

export default function Countries() {
  const [q, setQ] = useState("");
  const lists = groups.map((g) => ({ g, list: byGroup(g.id).filter((c) => c.name.toLowerCase().includes(q.toLowerCase())) }));
  const total = lists.reduce((s, x) => s + x.list.length, 0);
  return (
    <div>
      <div className="sticky top-16 z-20 border-b border-line bg-white">
        <div className="mx-auto flex max-w-[120rem] sm:px-8 flex-wrap items-center gap-3 px-4 py-3">
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="rounded-full border border-line px-4 py-2 font-medium transition hover:-translate-y-1 hover:border-ocean hover:text-ocean">
              <Icon name={g.icon} className="mr-1.5 inline h-4 w-4" /> {g.short}
            </a>
          ))}
          <input className="input !w-56 sm:ml-auto" placeholder="Search country" aria-label="Search country" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>
      <div className="mx-auto max-w-[120rem] sm:px-8 px-4 pb-16">
        {lists.map(({ g, list }) => list.length > 0 && (
          <section key={g.id} id={g.id} className="scroll-mt-40 pt-12">
            <h2 className="font-display text-3xl font-semibold"><span className="mr-3 inline-flex animate-float align-middle text-ocean" aria-hidden><Icon name={g.icon} className="h-8 w-8" /></span>{g.title} <span className="text-mute">({list.length})</span></h2>
            <p className="mt-1 text-lg text-mute">{g.blurb}</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">{list.map((c) => <CountryCard key={c.slug} c={c} />)}</div>
          </section>
        ))}
        {total === 0 && <p className="pt-12 text-lg text-mute">No country matches &quot;{q}&quot;. Try a shorter name.</p>}
      </div>
    </div>
  );
}
