"use client";
import { useState } from "react";
import Icon from "@/components/Icon";
import { CONTACT } from "@/lib/contact";

const items: [string, string, string, string][] = [
  ["mail", "Email", CONTACT.email, `mailto:${CONTACT.email}`],
  ["phone", "Phone / WhatsApp", `${CONTACT.phone}  /  ${CONTACT.phone2}`, `tel:${CONTACT.phone.replace(/\s/g, "")}`],
  ["pin", "Office", CONTACT.address, ""],
  ["clock", "Working hours", CONTACT.hours, ""],
];

export default function Contact() {
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const E = {
    name: v.name.trim().length >= 2 ? "" : "Enter your name.",
    email: /^\S+@\S+\.\S+$/.test(v.email.trim()) ? "" : "Enter a valid email.",
    message: v.message.trim().length >= 10 ? "" : "Write at least 10 characters.",
  };
  const set = (k: string, val: string) => setV((x) => ({ ...x, [k]: val }));
  function submit(e: React.FormEvent) {
    e.preventDefault(); setTried(true);
    if (E.name || E.email || E.message) return;
    setBusy(true); setTimeout(() => { setBusy(false); setSent(true); }, 1000);
  }
  const err = (m: string) => tried && m && <p className="mt-1 animate-rise text-sm text-stamp" role="alert">{m}</p>;

  return (
    <div className="mx-auto max-w-[120rem] px-4 py-12 sm:px-8">
      <h1 className="text-center font-display text-4xl font-semibold">Contact us</h1>
      <p className="mt-2 text-center text-lg text-mute">Questions about a visa or an application? We are happy to help.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.filter((it) => it[2].trim()).map(([ic, t, val, href], i) => (
          <div key={t} className="group animate-rise rounded-xl border border-line bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-ocean hover:shadow-xl" style={{ animationDelay: `${i * 0.08}s` }}>
            <span className="inline-flex animate-float text-ocean group-hover:animate-float-fast" style={{ animationDelay: `${i * 0.4}s` }}><Icon name={ic} className="h-9 w-9" /></span>
            <h2 className="mt-3 font-display text-lg font-semibold">{t}</h2>
            {href ? <a href={href} className="text-mute hover:text-ocean">{val}</a> : <p className="text-mute">{val}</p>}
          </div>
        ))}
      </div>
      <div id="form" className="mx-auto mt-12 max-w-2xl scroll-mt-24 rounded-2xl bg-white p-8 shadow-xl ring-1 ring-line">
        {sent ? (
          <div className="animate-rise py-8 text-center">
            <div className="mx-auto flex h-20 w-20 animate-pop items-center justify-center rounded-full bg-green-600 text-white"><Icon name="check" className="h-10 w-10" /></div>
            <h2 className="mt-5 font-display text-2xl font-semibold">Message sent</h2>
            <p className="mt-2 text-mute">Thank you, {v.name.split(" ")[0]}. We will reply to {v.email}.</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-4">
            <h2 className="font-display text-2xl font-semibold">Send a message</h2>
            <label><span className="mb-1 block text-sm font-medium">Your name</span><input className="input" value={v.name} onChange={(e) => set("name", e.target.value)} />{err(E.name)}</label>
            <label><span className="mb-1 block text-sm font-medium">Email</span><input className="input" type="email" value={v.email} onChange={(e) => set("email", e.target.value)} />{err(E.email)}</label>
            <label><span className="mb-1 block text-sm font-medium">Message</span><textarea className="input min-h-32" value={v.message} onChange={(e) => set("message", e.target.value)} />{err(E.message)}</label>
            <button className="btn" disabled={busy}>{busy ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" /> : "Send message"}</button>
          </form>
        )}
      </div>
    </div>
  );
}
