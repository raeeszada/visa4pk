"use client";
import Icon from "./Icon";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Country, countries, groups, etaDays } from "@/lib/data";
import Flag from "./Flag";
import CountryPhoto from "./CountryPhoto";
import { landmarkName } from "@/lib/photos";
import CountryCard from "./CountryCard";
import Faq from "./Faq";
import { CONTACT } from "@/lib/contact";

const NAV: [string, string][] = [["plan", "Plan Details"], ["disclaimer", "Plan Disclaimer"], ["schedule", "Visa Schedule"], ["documents", "Documents Required"], ["info", "Important Information"], ["faq", "FAQ"]];
const fmt = (d: Date) => d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
const card = "scroll-mt-24 rounded-xl border border-line bg-white p-6 shadow-sm";

export default function CountryDetail({ c }: { c: Country }) {
  const [vi, setVi] = useState(0);
  const [n, setN] = useState(1);
  const [done, setDone] = useState<string[]>([]);
  const [active, setActive] = useState("plan");
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: "-30% 0px -60% 0px" });
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const v = c.visas[vi];
  const g = groups.find((x) => x.id === c.group)!;
  const pct = Math.round((done.length / c.docs.length) * 100);
  const toggle = (d: string) => setDone((x) => (x.includes(d) ? x.filter((i) => i !== d) : [...x, d]));
  const similar = countries.filter((x) => x.group === c.group && x.slug !== c.slug).slice(0, 5);
  const maxDays = etaDays(c, vi);
  const date = (o: number) => (now ? fmt(new Date(now.getTime() + o * 864e5)) : `Day ${o}`);
  const steps: [string, string, number][] = [
    ["Process initiation", "Our representative will connect with you, if required.", 0],
    ["Application review", "Your application and documents are reviewed.", 1],
    ["Applied to embassy", "Application submitted to the embassy.", 2],
    ["Application status", `Estimated completion in ${v.days}.`, maxDays],
  ];
  const faqs: [string, string][] = [
    [`How long does the ${c.name} visa take?`, `The ${v.type.toLowerCase()} usually takes ${v.days} once your documents are verified.`],
    [`How long can I stay in ${c.name}?`, `The ${v.type.toLowerCase()} allows a stay of ${v.stay}.`],
    ["Which documents do I need?", "See the Documents Required section. The embassy may ask for additional documents."],
  ];

  return (
    <div className="bg-[#F2F6FB]">
      <div className="mx-auto grid max-w-[120rem] gap-6 px-4 py-8 sm:px-8 lg:grid-cols-[17rem_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-line bg-white p-5 shadow-sm">
            <h1 className="font-display text-2xl font-semibold leading-tight">{c.name} Visa Application</h1>
            <p className="mt-1 text-mute">Your plan summary is here</p>
            <nav className="-mx-1 mt-4 flex gap-1 overflow-x-auto lg:flex-col">
              {NAV.map(([id, l]) => (
                <a key={id} href={`#${id}`} onClick={() => setActive(id)} className={`whitespace-nowrap rounded-lg px-3 py-2 transition hover:translate-x-1 ${active === id ? "bg-sky font-medium text-ocean" : "hover:bg-sky/60"}`}>{l}</a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="min-w-0 space-y-6">
          <div className="relative flex h-64 items-center gap-6 overflow-hidden rounded-xl px-8 text-white">
            <CountryPhoto code={c.code} width={960} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-transparent" />
            <div className="relative animate-rise"><Flag code={c.code} size="lg" /></div>
            <p className="absolute bottom-3 right-4 text-xs text-white/80">Photo: {landmarkName(c.code)}</p>
            <div className="relative animate-rise" style={{ animationDelay: ".15s" }}>
              <p className="flex items-center gap-2 text-lg text-white/80"><Icon name={g.icon} className="h-5 w-5" /> {g.title}</p>
              <p className="font-display text-4xl font-semibold sm:text-5xl">{c.name}</p>
            </div>
            <span aria-hidden className="absolute right-[8%] top-6 hidden animate-float text-white/80 md:block"><Icon name="plane" className="h-14 w-14" /></span>
          </div>

          <section id="plan" className={card}>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-sky px-4 py-1.5 font-medium text-ocean">Processing in {v.days}</span>
              {c.visas.map((x, i) => (
                <button key={x.type} onClick={() => setVi(i)} aria-pressed={i === vi}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium uppercase transition duration-200 hover:-translate-y-0.5 ${i === vi ? "border-ocean bg-ocean text-white shadow-md" : "border-line hover:border-ocean"}`}>{x.type.replace(" visa", "")}</button>
              ))}
              <span className="rounded-full border border-line px-4 py-1.5 text-sm font-medium">STANDARD</span>
              <p className="ml-auto flex items-center gap-2 text-3xl font-semibold"><Icon name="user" className="h-7 w-7 text-mute" /> <span key={v.fee} className="inline-block animate-pop">${v.fee}</span></p>
            </div>
            <div key={vi} className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[["Visa Type", v.type.replace(" visa", "")], ["Stay", v.stay], ["Validity", v.validity], ["Entry Type", v.entry]].map(([l, val], i) => (
                <div key={l} className="animate-rise rounded-lg border border-line bg-sky/50 p-4 text-center transition hover:-translate-y-1 hover:shadow-md" style={{ animationDelay: `${i * 0.08}s` }}>
                  <p className="text-sm text-mute">{l}</p><p className="font-display text-xl font-semibold">{val}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <div className="flex items-center gap-3">
                <button aria-label="Fewer travelers" className="btn-ghost !px-4 !py-2 text-xl" onClick={() => setN(Math.max(1, n - 1))}>-</button>
                <span className="w-28 text-center font-medium">{n} traveler{n > 1 ? "s" : ""}</span>
                <button aria-label="More travelers" className="btn-ghost !px-4 !py-2 text-xl" onClick={() => setN(Math.min(10, n + 1))}>+</button>
                <span className="ml-2 text-lg">Total <b key={n} className="inline-block animate-rise font-display text-3xl text-ocean">${v.fee * n}</b></span>
              </div>
              <Link href={`/apply?country=${c.slug}&visa=${encodeURIComponent(v.type)}`} className="btn !px-8">Apply for {v.type}</Link>
            </div>
          </section>

          <div className="grid gap-6 xl:grid-cols-2">
            <section id="schedule" className={card}>
              <h2 className="font-display text-xl font-semibold">Visa Schedule</h2>
              <ol className="relative ml-3 mt-6 space-y-7 border-l-2 border-line pl-6">
                {steps.map(([t, d, o], i) => (
                  <li key={t + vi} className="relative animate-rise" style={{ animationDelay: `${i * 0.12}s` }}>
                    <span className={`absolute -left-[2rem] top-1 h-3.5 w-3.5 rounded-full ring-4 ring-white ${i < 3 ? "bg-ocean" : "bg-line"} ${i === 0 ? "animate-pulse-ring" : ""}`} />
                    <p><b className="text-ocean">{date(o)}</b> <span className="font-medium">{t}</span>{i === 2 && <span className="ml-2 rounded bg-ocean px-1.5 py-0.5 text-xs text-white">Embassy</span>}</p>
                    <p className="text-mute">{d}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section className={card}>
              <h2 className="font-display text-xl font-semibold"><Icon name="clock" className="mr-2 inline h-6 w-6 text-ocean" />Timings &amp; Holidays</h2>
              <div className="mt-5 divide-y divide-line rounded-lg border border-line">
                {CONTACT.hours && <div className="p-4"><p className="font-medium">Our working hours</p><p className="mt-1 text-mute">{CONTACT.hours}</p></div>}
                <div className="p-4"><p className="font-medium">Public holidays</p><p className="mt-1 text-mute">Processing timelines may vary with public holidays in your country and in {c.name}.</p></div>
              </div>
            </section>
          </div>

          <section id="disclaimer" className={card}>
            <h2 className="font-display text-xl font-semibold">Plan Disclaimer</h2>
            <p className="mt-2 text-mute">Fees are shown in US dollars and may change. The final decision on every visa is made by the embassy, and timelines are estimates.</p>
          </section>

          <section id="documents" className={card}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">Documents Required</h2>
              <span className="font-medium">{done.length}/{c.docs.length} ready</span>
            </div>
            <p className="mt-4 rounded border-l-4 border-ocean bg-sky p-4"><b>Note:</b> This document checklist is standard but not exhaustive. The embassy may request additional documents based on your case.</p>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-ocean transition-all duration-500" style={{ width: `${pct}%` }} /></div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {c.docs.map((d) => {
                const on = done.includes(d);
                return (
                  <li key={d}>
                    <button aria-pressed={on} onClick={() => toggle(d)} className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition duration-200 hover:-translate-y-1 hover:shadow-md ${on ? "border-green-600 bg-green-50" : "border-line"}`}>
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition ${on ? "scale-110 border-green-600 bg-green-600 text-white" : "border-line"}`}>{on && <Icon name="check" className="h-4 w-4" />}</span>
                      <span className={on ? "text-mute line-through" : ""}>{d}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="info" className={card}>
            <h2 className="font-display text-xl font-semibold">Important Information</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-mute">
              <li>Your passport must be valid for at least 6 months.</li>
              <li>Upload clear, readable scans of every document.</li>
              <li>Processing starts after your documents are verified.</li>
              <li>Fees are shown per traveler in US dollars.</li>
            </ul>
          </section>

          <section id="faq" className="scroll-mt-24">
            <h2 className="mb-4 font-display text-xl font-semibold">FAQ</h2>
            <Faq items={faqs} />
          </section>
        </div>
      </div>

      <section className="mx-auto max-w-[120rem] px-4 pb-16 sm:px-8">
        <h2 className="font-display text-2xl font-semibold">More in {g.title}</h2>
        <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">{similar.map((x) => <CountryCard key={x.slug} c={x} />)}</div>
      </section>
    </div>
  );
}
