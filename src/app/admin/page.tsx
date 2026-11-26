"use client";
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { App, STATUSES, Status, getApps, setStatus, useStore } from "@/lib/store";

const tone: Record<Status, string> = { Received: "bg-sky text-ocean", "Documents verified": "bg-indigo-50 text-indigo-700", Processing: "bg-amber-50 text-amber-700", Approved: "bg-green-50 text-green-700", Rejected: "bg-red-50 text-stamp" };
const IDLE = 15 * 60_000;

export default function Admin() {
  const apps = useStore(getApps, [] as App[]);
  const [q, setQ] = useState("");
  const [f, setF] = useState<"All" | Status>("All");

  async function signOut() {
    try { await fetch("/api/admin/logout", { method: "POST" }); } catch { /* ignore */ }
    window.location.href = "/admin/login";
  }
  useEffect(() => {
    let t = setTimeout(signOut, IDLE);
    const reset = () => { clearTimeout(t); t = setTimeout(signOut, IDLE); };
    const ev = ["mousemove", "keydown", "click", "scroll"];
    ev.forEach((e) => window.addEventListener(e, reset));
    return () => { clearTimeout(t); ev.forEach((e) => window.removeEventListener(e, reset)); };
  }, []);

  const list = apps.filter((a) => (f === "All" || a.status === f) && `${a.name} ${a.ref} ${a.email} ${a.country}`.toLowerCase().includes(q.toLowerCase()));
  const count = (s: Status[]) => apps.filter((a) => s.includes(a.status)).length;
  const stats: [string, number, string][] = [["Total applications", apps.length, "file"], ["In progress", count(["Received", "Documents verified", "Processing"]), "clock"], ["Approved", count(["Approved"]), "check"], ["Rejected", count(["Rejected"]), "x"]];

  return (
    <div className="mx-auto max-w-[120rem] px-4 py-10 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="flex items-center gap-3 font-display text-3xl font-semibold"><Icon name="shield" className="h-8 w-8 text-ocean" />Admin dashboard</h1>
        <button className="btn-ghost" onClick={signOut}>Sign out</button>
      </div>
      <p className="mt-2 text-mute">Signed out automatically after 15 minutes of inactivity.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([l, n, ic], i) => (
          <div key={l} className="animate-rise rounded-xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg" style={{ animationDelay: `${i * 0.08}s` }}>
            <span className="text-ocean"><Icon name={ic} className="h-7 w-7" /></span>
            <p className="mt-2 text-mute">{l}</p><p className="font-display text-3xl font-semibold">{n}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <input className="input !w-72" placeholder="Search name, reference, email" aria-label="Search applications" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input !w-56" aria-label="Filter by status" value={f} onChange={(e) => setF(e.target.value as "All" | Status)}>
          <option>All</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      {apps.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-line bg-white p-10 text-center">
          <p className="text-lg">No applications yet.</p>
          <p className="mt-1 text-mute">New applications will appear here as soon as someone applies.</p>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-line bg-white shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-sky"><tr>{["Reference", "Applicant", "Destination", "Fee", "Submitted", "Status"].map((h) => <th key={h} className="p-3 font-medium">{h}</th>)}</tr></thead>
            <tbody>
              {list.map((a) => (
                <tr key={a.ref} className="border-t border-line transition hover:bg-sky/40">
                  <td className="p-3 font-medium">{a.ref}</td>
                  <td className="p-3">{a.name}<br /><span className="text-sm text-mute">{a.email}</span></td>
                  <td className="p-3">{a.country}<br /><span className="text-sm text-mute">{a.visa}</span></td>
                  <td className="p-3">${a.fee}</td>
                  <td className="p-3 text-sm text-mute">{new Date(a.createdAt).toLocaleDateString("en-GB")}</td>
                  <td className="p-3">
                    <select aria-label={`Status for ${a.ref}`} value={a.status} onChange={(e) => setStatus(a.ref, e.target.value as Status)} className={`rounded-full border-0 px-3 py-1.5 text-sm font-medium transition ${tone[a.status]}`}>
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
              {list.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-mute">No applications match.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
