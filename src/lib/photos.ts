import { useEffect, useState } from "react";

// Famous landmark per country (Wikipedia article title). Photos are loaded from Wikipedia / Wikimedia Commons.
export const LANDMARKS: Record<string, string> = {
  at: "Schönbrunn_Palace", be: "Grand-Place", bg: "Alexander_Nevsky_Cathedral,_Sofia", hr: "Walls_of_Dubrovnik", cz: "Charles_Bridge",
  dk: "Nyhavn", ee: "Tallinn", fi: "Helsinki_Cathedral", fr: "Eiffel_Tower", de: "Brandenburg_Gate", gr: "Parthenon",
  hu: "Hungarian_Parliament_Building", is: "Hallgrímskirkja", it: "Colosseum", lv: "Riga_Cathedral", li: "Vaduz_Castle",
  lt: "Trakai_Island_Castle", lu: "Adolphe_Bridge", mt: "Valletta", nl: "Kinderdijk", no: "Geirangerfjord", pl: "Wawel_Castle",
  pt: "Belém_Tower", ro: "Bran_Castle", sk: "Bratislava_Castle", si: "Lake_Bled", es: "Sagrada_Família", se: "Gamla_stan", ch: "Matterhorn",
  ae: "Burj_Khalifa", sa: "Kingdom_Centre", qa: "Museum_of_Islamic_Art,_Doha", om: "Sultan_Qaboos_Grand_Mosque", bh: "Bahrain_World_Trade_Center",
  kw: "Kuwait_Towers", jo: "Petra", eg: "Great_Pyramid_of_Giza",
  tr: "Hagia_Sophia", my: "Petronas_Towers", th: "Wat_Arun", sg: "Marina_Bay_Sands", id: "Borobudur", jp: "Mount_Fuji", kr: "Gyeongbokgung",
  cn: "Great_Wall_of_China", in: "Taj_Mahal", lk: "Sigiriya", vn: "Hạ_Long_Bay", az: "Flame_Towers", np: "Boudhanath",
  gb: "Big_Ben", us: "Statue_of_Liberty", ca: "CN_Tower", au: "Sydney_Opera_House", nz: "Milford_Sound", ie: "Cliffs_of_Moher",
};

export const landmarkName = (code: string) => (LANDMARKS[code] ?? "").replace(/_/g, " ").split(",")[0];

const pending = new Map<string, Promise<string | null>>();
function thumb(title: string): Promise<string | null> {
  const key = `vp_img_${title}`;
  try { const c = sessionStorage.getItem(key); if (c) return Promise.resolve(c); } catch { /* ignore */ }
  let p = pending.get(title);
  if (!p) {
    p = fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const s: string | undefined = d?.thumbnail?.source;
        if (s) { try { sessionStorage.setItem(key, s); } catch { /* ignore */ } }
        return s ?? null;
      })
      .catch(() => null);
    pending.set(title, p);
  }
  return p;
}

// undefined = loading, null = no photo available
export function useLandmark(code: string, width = 500): string | null | undefined {
  const [src, setSrc] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    let on = true;
    const title = LANDMARKS[code];
    if (!title) { setSrc(null); return; }
    thumb(title).then((s) => { if (on) setSrc(s ? s.replace(/\/\d+px-/, `/${width}px-`) : null); });
    return () => { on = false; };
  }, [code, width]);
  return src;
}
