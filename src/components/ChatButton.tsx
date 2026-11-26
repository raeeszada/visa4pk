"use client";
import Icon from "./Icon";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/lib/contact";

const quick = [["Start an application", "/apply"], ["Track my application", "/track"], ["Browse countries", "/countries"]];

export default function ChatButton() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  if (path.startsWith("/admin")) return null;
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 animate-rise overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-line">
          <div className="bg-ink px-4 py-3 font-medium text-white">Chat with us</div>
          <div className="space-y-3 p-4">
            <p className="rounded-xl rounded-tl-none bg-sky p-3">Hi! How can we help with your visa today?</p>
            {quick.map(([l, h]) => (
              <Link key={h} href={h} onClick={() => setOpen(false)} className="block rounded-lg border border-line px-3 py-2 text-center font-medium transition hover:-translate-y-0.5 hover:border-ocean">{l}</Link>
            ))}
            <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="block text-center text-sm text-ocean hover:underline">Or call {CONTACT.phone}</a>
          </div>
        </div>
      )}
      <span className="animate-float">
        <button aria-label={open ? "Close chat" : "Open chat"} aria-expanded={open} onClick={() => setOpen(!open)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-2xl text-white shadow-xl transition hover:scale-110"><Icon name={open ? "x" : "message"} className="h-6 w-6" /></button>
      </span>
    </div>
  );
}
