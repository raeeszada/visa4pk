export type Visa = { type: string; fee: number; days: string; stay: string; validity: string; entry: string };
export type GroupId = "schengen" | "arabian" | "asian" | "other";
export type Country = { slug: string; name: string; code: string; group: GroupId; region: string; visas: Visa[]; docs: string[] };

export const groups: { id: GroupId; title: string; blurb: string; icon: string; short: string }[] = [
  { id: "schengen", title: "Schengen countries", blurb: "One visa, 29 European countries.", icon: "landmark", short: "Schengen" },
  { id: "arabian", title: "Arabian countries", blurb: "Gulf and Middle East destinations.", icon: "sun", short: "Arabian" },
  { id: "asian", title: "Asian countries", blurb: "From Turkey to Japan, tourist and business visas.", icon: "mountain", short: "Asian" },
  { id: "other", title: "UK, USA and more", blurb: "Popular long-haul destinations.", icon: "globe", short: "UK & USA" },
];

const base = ["Passport valid 6+ months", "Passport-size photo (white background)", "Bank statement (last 3 months)", "Travel itinerary", "Hotel booking"];
const extra: Record<GroupId, string[]> = {
  schengen: ["Travel insurance (€30,000)", "Employment or business proof"],
  arabian: ["Return flight ticket"], asian: ["Return flight ticket"], other: ["Employment or business proof"],
};

const make = (name: string, code: string, group: GroupId, fee: number, days: string, stay = "30 days"): Country => ({
  slug: name.toLowerCase().replace(/[^a-z]+/g, "-"), name, code, group,
  region: groups.find((g) => g.id === group)!.title,
  docs: [...base, ...extra[group]],
  visas: [
    { type: "Tourist visa", fee, days, stay, validity: stay, entry: "Single" },
    { type: "Business visa", fee: Math.round(fee * 1.4), days, stay, validity: "6 months", entry: "Multiple" },
    { type: "Transit visa", fee: Math.round(fee * 0.6), days: "1-3 days", stay: "5 days", validity: "5 days", entry: "Single" },
  ],
});

const S = "Austria:at,Belgium:be,Bulgaria:bg,Croatia:hr,Czechia:cz,Denmark:dk,Estonia:ee,Finland:fi,France:fr,Germany:de,Greece:gr,Hungary:hu,Iceland:is,Italy:it,Latvia:lv,Liechtenstein:li,Lithuania:lt,Luxembourg:lu,Malta:mt,Netherlands:nl,Norway:no,Poland:pl,Portugal:pt,Romania:ro,Slovakia:sk,Slovenia:si,Spain:es,Sweden:se,Switzerland:ch";
const A = "United Arab Emirates:ae:95:2-4 days,Saudi Arabia:sa:120:3-5 days,Qatar:qa:60:1-3 days,Oman:om:70:2-3 days,Bahrain:bh:45:1-2 days,Kuwait:kw:80:3-5 days,Jordan:jo:55:2-3 days,Egypt:eg:70:3-5 days";
const AS = "Turkey:tr:60:1-2 days,Malaysia:my:40:3-5 days,Thailand:th:50:5-7 days,Singapore:sg:30:3-5 days,Indonesia:id:45:3-5 days,Japan:jp:35:5-7 days,South Korea:kr:60:5-10 days,China:cn:140:4-7 days,India:in:85:3-5 days,Sri Lanka:lk:50:1-3 days,Vietnam:vn:25:3-5 days,Azerbaijan:az:25:3 days,Nepal:np:30:1-2 days";
const O = "United Kingdom:gb:140:15-21 days,United States:us:185:Varies,Canada:ca:100:20-30 days,Australia:au:145:15-25 days,New Zealand:nz:170:15-20 days,Ireland:ie:90:15-20 days";

const parse = (s: string, g: GroupId) => s.split(",").map((i) => { const [n, c, f, d] = i.split(":"); return make(n, c, g, Number(f ?? 90), d ?? "10-15 days", g === "schengen" ? "90 days" : "30 days"); });

export const countries: Country[] = [...parse(S, "schengen"), ...parse(A, "arabian"), ...parse(AS, "asian"), ...parse(O, "other")];
export const getCountry = (slug: string) => countries.find((c) => c.slug === slug);
export const byGroup = (id: GroupId) => countries.filter((c) => c.group === id);

// Estimated date the visa is ready: today + the longest processing time + a small per-country spread.
export const etaDays = (c: Country, vi = 0) => {
  const n = Number((c.visas[vi].days.match(/\d+/g) ?? ["30"]).pop());
  return n + ((countries.findIndex((x) => x.slug === c.slug) * 3) % 5);
};
