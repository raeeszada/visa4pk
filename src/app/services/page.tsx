import Link from "next/link";
import Icon from "@/components/Icon";
import Flag from "@/components/Flag";
import Faq from "@/components/Faq";

const clients = [
  ["graduation", "Students planning to study abroad", "Choose the right student visa and prepare the documents universities and embassies ask for."],
  ["briefcase", "Professionals seeking jobs overseas", "Understand work visa rules for your destination before you accept an offer."],
  ["users", "Families applying together", "Plan one application for the whole family and keep every passport and document in order."],
  ["rocket", "Entrepreneurs and investors", "Find the visa that fits business trips, meetings and setting up in a new country."],
];
const why = [
  "Support that fits your situation", "Up-to-date rules for every country",
  "Fees shown before you apply", "A document checklist for each visa",
  "Clear updates at every step", "Answers to your questions after approval",
];
const stats = [["56", "Destinations"], ["3", "Visa types per country"], ["4", "Simple steps to apply"]];
const faqs: [string, string][] = [
  ["How do I apply for a visa online?", "Pick your destination, choose a visa type, fill in the four-step form, upload your documents and pay the fee. You get a reference number to track your application."],
  ["Can I apply for a visa directly?", "In most cases yes, through the embassy or official portal. We help you prepare the application so it is complete and correct before it is submitted."],
  ["What are the requirements for a visa?", "Usually a passport valid for 6+ months, a photo, bank statements, a travel plan and a hotel booking. Each country page lists the exact documents."],
  ["How long is a visa valid for?", "It depends on the country and visa type. Tourist visas often allow 30 to 90 days per stay. The allowed stay is shown on every country page."],
  ["What are the 5 basic steps to apply for a visa?", "1. Choose your country and visa type. 2. Gather your documents. 3. Fill in the application. 4. Pay the fee and submit. 5. Track your application until a decision."],
];

export default function Services() {
  return (
    <>
      <section className="bg-gradient-to-br from-ink to-[#1b3f78] text-white">
        <div className="mx-auto grid max-w-[120rem] sm:px-8 items-center gap-10 px-4 py-16 md:grid-cols-2">
          <div>
            <h1 className="animate-rise font-display text-4xl font-semibold leading-tight sm:text-5xl">Visa consultancy for study, work and travel</h1>
            <p className="animate-rise mt-4 text-lg text-white/80" style={{ animationDelay: ".15s" }}>Get guidance on student, tourist and business visas, from choosing the right one to submitting your documents.</p>
            <div className="animate-rise mt-7 flex flex-wrap gap-3" style={{ animationDelay: ".3s" }}>
              <Link href="/contact#form" className="btn">Book free consultation</Link>
              <Link href="/apply" className="inline-flex items-center justify-center rounded-lg border border-white/70 px-5 py-3 font-medium transition duration-200 hover:-translate-y-1 hover:bg-white/10">Apply now</Link>
            </div>
            <dl className="mt-10 flex gap-8">
              {stats.map(([n, l]) => <div key={l}><dt className="font-display text-3xl font-semibold">{n}</dt><dd className="text-sm text-white/70">{l}</dd></div>)}
            </dl>
          </div>
          <div className="mx-auto grid max-w-sm grid-cols-3 gap-5 rounded-3xl bg-white/10 p-6 ring-1 ring-white/20">
            {["ae", "gb", "us", "tr", "jp", "fr"].map((c, i) => <div key={c} className="flex justify-center"><Flag code={c} delay={i * 0.4} /></div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[120rem] sm:px-8 px-4 py-16">
        <h2 className="text-center font-display text-3xl font-semibold">Who needs a visa consultant?</h2>
        <p className="mt-2 text-center text-lg text-mute">Clients with different goals, one clear process.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {clients.map(([icon, t, d], i) => (
            <div key={t} className="group rounded-xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-ocean hover:shadow-xl">
              <span className="inline-flex animate-float text-ocean group-hover:animate-float-fast" style={{ animationDelay: `${i * 0.5}s` }} aria-hidden><Icon name={icon} className="h-10 w-10" /></span>
              <h3 className="mt-4 font-display text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-mute">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sky">
        <div className="mx-auto max-w-[120rem] sm:px-8 px-4 py-16">
          <h2 className="text-center font-display text-3xl font-semibold">Why people choose us</h2>
          <p className="mt-2 text-center text-lg text-mute">Care in every step of the visa process.</p>
          <ul className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {why.map((w) => (
              <li key={w} className="flex items-center gap-3 text-lg transition hover:translate-x-1">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-stamp text-white"><Icon name="check" className="h-4 w-4" /></span>{w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[120rem] sm:px-8 px-4 py-16">
        <div className="rounded-3xl bg-gradient-to-br from-ink to-[#1b3f78] px-6 py-12 text-center text-white shadow-xl">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Ready to start your journey abroad?</h2>
          <p className="mt-3 text-lg text-white/80">Let us guide you through every step of your visa application.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/contact#form" className="btn">Book free consultation</Link>
            <Link href="/contact" className="inline-flex items-center justify-center rounded-lg border border-white/70 px-5 py-3 font-medium transition duration-200 hover:-translate-y-1 hover:bg-white/10">Contact us</Link>
          </div>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            {stats.map(([n, l]) => <div key={l}><dt className="font-display text-3xl font-semibold">{n}</dt><dd className="text-white/70">{l}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20">
        <h2 className="text-center font-display text-3xl font-semibold">Frequently asked questions</h2>
        <p className="mb-8 mt-2 text-center text-lg text-mute">Quick answers to common visa questions.</p>
        <Faq items={faqs} />
      </section>
    </>
  );
}
