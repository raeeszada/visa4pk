"use client";
import { useEffect, useState } from "react";
import { Country, etaDays } from "@/lib/data";

export default function VisaDate({ c }: { c: Country }) {
  const [t, setT] = useState("");
  useEffect(() => {
    const d = new Date(Date.now() + etaDays(c) * 864e5);
    setT(`${d.toLocaleDateString("en-GB", { weekday: "short" })}, ${d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`);
  }, [c]);
  return <p className="mt-1 min-h-[1.6em] text-mute">{t && `Get visa on ${t}`}</p>;
}
