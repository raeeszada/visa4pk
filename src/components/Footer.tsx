import Link from "next/link";
import { CONTACT } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-[120rem] sm:px-8 gap-6 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold">VisaPortal</p>
          <p className="mt-2 text-sm text-white/70">Apply for your visa online and track every step.</p>
          <p className="mt-3 text-xs text-white/50">Landmark photos: Wikipedia / Wikimedia Commons</p>
        </div>
        <ul className="space-y-1 text-sm text-white/80">
          <li><Link href="/countries">All countries</Link></li>
          <li><Link href="/apply">Start an application</Link></li>
          <li><Link href="/track">Track application</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/contact">Contact us</Link></li>
          <li><Link href="/login">Log in</Link></li>
        </ul>
        <div className="space-y-1 text-sm text-white/70">
          {CONTACT.email && <p>{CONTACT.email}</p>}
          <p>{CONTACT.phone}</p>
          <p>{CONTACT.phone2}</p>
          {CONTACT.address && <p>{CONTACT.address}</p>}
        </div>
      </div>
    </footer>
  );
}
