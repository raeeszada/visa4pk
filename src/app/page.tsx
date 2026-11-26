import SearchBox from "@/components/SearchBox";
import Icon from "@/components/Icon";
import RotatingCountry from "@/components/RotatingCountry";
import Link from "next/link";
import CountryCard from "@/components/CountryCard";
import { groups, byGroup } from "@/lib/data";

const icons = ["globe", "file", "card", "send"];
const floaters = [
  { e: "plane", c: "left-[8%] top-[18%] text-5xl", d: 0 },
  { e: "id", c: "right-[10%] top-[14%] text-6xl", d: 0.8 },
  { e: "globe", c: "right-[22%] bottom-[12%] text-5xl", d: 1.6 },
  { e: "luggage", c: "left-[30%] bottom-[8%] text-4xl", d: 0.4 },
  { e: "pin", c: "right-[4%] top-[55%] text-4xl", d: 1.2 },
];
const steps = [
  ["Pick a destination", "See visa types, fees and the documents you need."],
  ["Fill in the form", "Enter passport and travel details, then upload documents."],
  ["Pay and submit", "Review everything, pay the fee and get a reference number."],
  ["Track and receive", "Follow your status and download your visa by email."],
];
const faqs = [
  ["How long does processing take?", "It depends on the country and visa type. Each country page shows the usual range."],
  ["Can I edit my application after submitting?", "Contact support with your reference number before processing starts."],
  ["What if my visa is refused?", "You will get the reason by email and can re-apply with corrected documents."],
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-sky to-white">
        {floaters.map((f) => (
          <span key={f.e} aria-hidden className={`absolute hidden animate-float select-none text-ocean/50 md:block ${f.c}`} style={{ animationDelay: `${f.d}s` }}><Icon name={f.e} className="h-12 w-12" /></span>
        ))}
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:py-24">
          <h1 className="animate-rise font-display text-4xl font-semibold leading-tight sm:text-6xl">Get <RotatingCountry /> Visa Online</h1>
          <p className="animate-rise mt-4 text-lg text-mute sm:text-xl" style={{ animationDelay: ".2s" }}>Apply online, upload your documents once and track every step.</p>
          <div className="animate-rise mx-auto mt-8 max-w-2xl" style={{ animationDelay: ".4s" }}><SearchBox /></div>
          <div className="animate-rise mt-8 flex flex-wrap justify-center gap-6 text-mute" style={{ animationDelay: ".6s" }}>
            {["55+ destinations", "Online tracking", "Secure document upload"].map((t) => <span key={t} className="inline-flex items-center gap-1.5"><Icon name="check" className="h-4 w-4 text-ocean" />{t}</span>)}
          </div>
        </div>
      </section>

      {groups.map((g) => {
        const list = byGroup(g.id);
        return (
          <section key={g.id} className="mx-auto max-w-[120rem] sm:px-8 px-4 pt-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-semibold"><span className="mr-3 inline-flex animate-float align-middle text-ocean" aria-hidden><Icon name={g.icon} className="h-8 w-8" /></span>{g.title}</h2>
                <p className="mt-1 text-lg text-mute">{g.blurb}</p>
              </div>
              <Link href={`/countries#${g.id}`} className="shrink-0 font-medium text-stamp transition hover:translate-x-1">See all {list.length}</Link>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">{list.slice(0, 5).map((c) => <CountryCard key={c.slug} c={c} />)}</div>
          </section>
        );
      })}
      <div className="h-14" />

      <section className="bg-sky">
        <div className="mx-auto max-w-[120rem] sm:px-8 px-4 py-14">
          <h2 className="font-display text-2xl font-semibold">How it works</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="group rounded-xl p-2 transition duration-300 hover:-translate-y-1">
                <span className="flex h-16 w-16 animate-float items-center justify-center rounded-full bg-white text-3xl shadow-lg group-hover:animate-float-fast" style={{ animationDelay: `${i * 0.5}s` }} aria-hidden><Icon name={icons[i]} className="h-8 w-8 text-ocean" /></span>
                <h3 className="mt-4 font-medium">{t}</h3>
                <p className="text-sm text-mute">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14">
        <h2 className="font-display text-2xl font-semibold">Common questions</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-4"><summary className="cursor-pointer font-medium transition hover:text-stamp">{q}</summary><p className="mt-2 text-mute">{a}</p></details>
          ))}
        </div>
      </section>
    </>
  );
}
