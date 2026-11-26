"use client";
import { useState } from "react";
import { useLandmark } from "@/lib/photos";

export default function CountryPhoto({ code, width = 500, className = "" }: { code: string; width?: number; className?: string }) {
  const src = useLandmark(code, width);
  const [bad, setBad] = useState(false);
  if (src && !bad) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" loading="lazy" onError={() => setBad(true)} className={`object-cover ${className}`} />;
  }
  return <div className={`${className} ${src === undefined ? "animate-pulse bg-sky" : "bg-gradient-to-br from-ink to-ocean"}`} />;
}
