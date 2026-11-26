import { notFound } from "next/navigation";
import CountryDetail from "@/components/CountryDetail";
import { countries, getCountry } from "@/lib/data";

export function generateStaticParams() { return countries.map((c) => ({ slug: c.slug })); }

export default function CountryPage({ params }: { params: { slug: string } }) {
  const c = getCountry(params.slug);
  if (!c) notFound();
  return <CountryDetail c={c} />;
}
