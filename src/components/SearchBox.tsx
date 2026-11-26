"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { groups, byGroup } from "@/lib/data";

export default function SearchBox() {
  const router = useRouter();
  const [slug, setSlug] = useState("");
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-white p-4 text-ink shadow-2xl sm:flex-row">
      <label className="flex-1">
        <span className="sr-only">Destination country</span>
        <select className="input" value={slug} onChange={(e) => setSlug(e.target.value)}>
          <option value="">Where are you going?</option>
          {groups.map((g) => (
            <optgroup key={g.id} label={g.title}>
              {byGroup(g.id).map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </optgroup>
          ))}
        </select>
      </label>
      <button className="btn" disabled={!slug} onClick={() => router.push(`/countries/${slug}`)}>Check requirements</button>
    </div>
  );
}
