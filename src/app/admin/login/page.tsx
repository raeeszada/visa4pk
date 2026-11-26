"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password: pw }) });
      if (r.ok) { router.replace("/admin"); return; }
      setErr((await r.json()).error ?? "Login failed.");
    } catch { setErr("Could not reach the server."); }
    setBusy(false);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <form onSubmit={submit} className="animate-rise rounded-2xl bg-white p-8 shadow-xl ring-1 ring-line">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sky text-ocean"><Icon name="lock" className="h-7 w-7" /></div>
        <h1 className="mt-4 font-display text-2xl font-semibold">Admin sign in</h1>
        <label className="mt-6 block"><span className="mb-1 block text-sm font-medium">Admin email</span><input className="input" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label className="mt-4 block"><span className="mb-1 block text-sm font-medium">Password</span><input className="input" type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} required /></label>
        {err && <p className="mt-4 animate-rise text-sm text-stamp" role="alert">{err}</p>}
        <button className="btn mt-6 w-full" disabled={busy}>{busy ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" /> : "Sign in"}</button>
      </form>
    </div>
  );
}
