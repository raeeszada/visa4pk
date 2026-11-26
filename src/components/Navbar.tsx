"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { getUser, useStore, User } from "@/lib/store";

const tabs = [["/", "Visa"], ["/countries", "Countries"], ["/services", "Services"], ["/track", "Track"], ["/contact", "Contact"]];

export default function Navbar() {
  const path = usePathname();
  const user = useStore<User | null>(getUser, null);
  if (path.startsWith("/admin")) return null;
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <nav className="mx-auto flex max-w-[120rem] flex-wrap items-center justify-between gap-y-2 px-4 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-semibold">
          <span className="inline-flex animate-float text-ocean" aria-hidden><Icon name="plane" className="h-6 w-6" /></span>
          <span>Visa<span className="text-stamp">Portal</span></span>
        </Link>
        <div className="order-last flex w-full justify-center md:order-none md:w-auto">
          <div className="flex rounded-xl border border-line p-1">
            {tabs.map(([h, l]) => (
              <Link key={h} href={h} className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${active(h) ? "bg-sky font-medium text-ocean" : "hover:bg-sky/60"}`}>{l}</Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link href="/admin/login" className="transition hover:text-ocean">Admin</Link>
          {user
            ? <Link href="/account" className="flex items-center gap-1.5 transition hover:text-ocean"><Icon name="user" className="h-4 w-4" />{user.name.split(" ")[0]}</Link>
            : <Link href="/login" className="transition hover:text-stamp">Log in</Link>}
          <Link href="/apply" className="btn !py-2">Apply now</Link>
        </div>
      </nav>
    </header>
  );
}
