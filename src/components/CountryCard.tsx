import Link from "next/link";
import { Country } from "@/lib/data";
import Flag from "./Flag";
import VisaDate from "./VisaDate";
import CountryPhoto from "./CountryPhoto";

export default function CountryCard({ c }: { c: Country }) {
  const from = c.visas[0].fee;
  const delay = (c.slug.length % 5) * 0.5;
  return (
    <Link
      href={`/countries/${c.slug}`}
      className="group block overflow-hidden rounded-xl border border-line bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-ocean hover:shadow-xl hover:shadow-ocean/15"
    >
      <div className="relative">
        <div className="h-44 overflow-hidden"><CountryPhoto code={c.code} className="h-full w-full transition duration-500 group-hover:scale-110" /></div>
        <div className="absolute -bottom-7 left-5 group-hover:[&>img]:animate-float-fast"><Flag code={c.code} delay={delay} /></div>
      </div>
      <div className="px-5 pb-5 pt-10">
        <h3 className="font-display text-2xl font-semibold leading-tight">{c.name}</h3>
        <VisaDate c={c} />
        <p className="mt-3 flex items-center justify-between text-lg">
          <span>From <b>${from}</b></span>
          <span className="font-medium text-ocean opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">View visa</span>
        </p>
      </div>
    </Link>
  );
}
