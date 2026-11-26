"use client";
import { useState } from "react";
import Icon from "@/components/Icon";
import { App, STATUSES, getApps } from "@/lib/store";

const flow = STATUSES.filter((s) => s !== "Rejected");

export default function Track() {
  const [ref, setRef] = useState("");
  const [app, setApp] = useState<App | null>(null);
  const [msg, setMsg] = useState("");

  function check() {
    const r = ref.trim().toUpperCase();
    setApp(null);
    if (!/^VP-\d{6}$/.test(r)) { setMsg("Enter a reference like VP-123456."); return; }
    const a = getApps().find((x) => x.ref === r);
    if (!a) { setMsg("No application found with this number on this device."); return; }
    setMsg(""); setApp(a);
  }
  const idx = app && app.status !== "Rejected"
  ? flow.indexOf(app.status)
  : -1;

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <h1 className="font-display text-3xl font-semibold">Track your application</h1>
      <div className="mt-6 flex gap-3">
        <input className="input" placeholder="VP-123456" aria-label="Reference number" value={ref} onChange={(e) => setRef(e.target.value)} onKeyDown={(e) => e.key === "Enter" && check()} />
        <button className="btn" onClick={check}>Check status</button>
      </div>
      {msg && <p className="mt-3 animate-rise text-stamp" role="alert">{msg}</p>}
      {app && (
        <div className="mt-8 animate-rise rounded-xl border border-line bg-white p-6 shadow-sm">
          <p className="text-mute">{app.visa} - {app.country}</p>
          <p className="font-display text-xl font-semibold">{app.name}</p>
          {app.status === "Rejected" ? (
            <p className="mt-5 rounded-lg bg-red-50 p-4 text-stamp">This application was not approved. Contact support for the reason and next steps.</p>
          ) : (
            <ol className="mt-6 space-y-4">
              {flow.map((s, i) => (
                <li key={s} className={`flex items-center gap-3 ${i <= idx ? "font-medium" : "text-mute"}`}>
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full text-white transition ${i <= idx ? "bg-ocean" : "bg-line"}`}>{i <= idx && <Icon name="check" className="h-4 w-4" />}</span>{s}
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </div>
  );
}
