"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { App, Status, getApps, getUser, logout, useStore, User } from "@/lib/store";

const tone: Record<Status, string> = { Received: "bg-sky text-ocean", "Documents verified": "bg-indigo-50 text-indigo-700", Processing: "bg-amber-50 text-amber-700", Approved: "bg-green-50 text-green-700", Rejected: "bg-red-50 text-stamp" };

export default function Account() {
  const router = useRouter();
  const user = useStore<User | null>(getUser, null);
  const all = useStore(getApps, [] as App[]);

  if (!user) return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="font-display text-3xl font-semibold">Your applications</h1>
      <p className="mt-3 text-lg text-mute">Log in to see every application made with your email. You can also apply or track without an account.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/login" className="btn">Log in</Link><Link href="/apply" className="btn-ghost">Apply as guest</Link><Link href="/track" className="btn-ghost">Track by number</Link></div>
    </div>
  );

  const mine = all.filter((a) => a.email.toLowerCase() === user.email);
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="font-display text-3xl font-semibold">Welcome, {user.name}</h1><p className="text-mute">{user.email}</p></div>
        <div className="flex gap-3"><Link href="/apply" className="btn">New application</Link><button className="btn-ghost" onClick={() => { logout(); router.push("/"); }}>Log out</button></div>
      </div>
      <div className="mt-8 space-y-4">
        {mine.map((a, i) => (
          <div key={a.ref} className="flex animate-rise flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg" style={{ animationDelay: `${i * 0.06}s` }}>
            <div><p className="font-display text-lg font-semibold">{a.country} - {a.visa}</p><p className="text-mute">{a.ref} - ${a.fee}</p></div>
            <span className={`rounded-full px-4 py-1.5 text-sm font-medium ${tone[a.status]}`}>{a.status}</span>
          </div>
        ))}
        {mine.length === 0 && <p className="rounded-xl border border-dashed border-line bg-white p-8 text-center text-mute">No applications yet. Applications made with {user.email} will show up here.</p>}
      </div>
    </div>
  );
}
