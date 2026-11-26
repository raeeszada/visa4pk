"use client";
import Icon from "@/components/Icon";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Flag from "@/components/Flag";
import { addApp } from "@/lib/store";
import { groups, byGroup, getCountry } from "@/lib/data";

type Form = Record<string, string>;
const STEPS = [["user", "Applicant"], ["id", "Passport"], ["globe", "Travel"], ["check", "Review"]];
const FIELDS = [["fullName", "email", "dob"], ["passportNo", "expiry", "nationality"], ["country", "visaType", "arrival"], ["agree"]];
const TIPS = ["Use your name exactly as written on your passport.", "Your passport must be valid for at least 6 more months.", "Upload clear scans of your passport and photo.", "Check every detail. You can jump back to edit any step."];
const CONF = ["#1D5FA8", "#C23B2E", "#F2B01E", "#2E9E6B", "#7A5AF8"];

type FP = { form: Form; set: (k: string, v: string) => void; touched: string[]; touch: (k: string) => void; E: Record<string, string> };

function R({ i, children }: { i: number; children: React.ReactNode }) {
  return <div className="animate-rise" style={{ animationDelay: `${i * 0.08}s` }}>{children}</div>;
}

function Field({ name, label, icon, type = "text", form, set, touched, touch, E }: FP & { name: string; label: string; icon: string; type?: string }) {
  const v = form[name] ?? "";
  const bad = touched.includes(name) && E[name];
  const ok = v && !E[name];
  const isDate = type === "date";
  return (
    <div>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" aria-hidden><Icon name={icon} /></span>
        <input id={name} type={type} placeholder=" " value={v} onChange={(e) => set(name, e.target.value)} onBlur={() => touch(name)}
          className={`peer input h-16 !pb-1.5 !pl-12 !pt-6 ${bad ? "!border-stamp" : ok ? "!border-green-600" : ""}`} />
        <label htmlFor={name} className={`pointer-events-none absolute left-12 -translate-y-1/2 text-mute transition-all duration-200 peer-focus:top-4 peer-focus:text-xs peer-focus:text-ocean peer-[:not(:placeholder-shown)]:top-4 peer-[:not(:placeholder-shown)]:text-xs ${isDate ? "top-4 text-xs" : "top-1/2"}`}>{label}</label>
        {ok && <span className={`absolute top-1/2 -translate-y-1/2 animate-pop font-semibold text-green-600 ${isDate ? "right-12" : "right-4"}`}><Icon name="check" /></span>}
      </div>
      {bad && <p className="mt-1 animate-rise text-sm text-stamp" role="alert">{E[name]}</p>}
    </div>
  );
}

function ApplyForm() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>({ country: params.get("country") ?? "", visaType: params.get("visa") ?? "" });
  const [touched, setTouched] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [drag, setDrag] = useState(false);
  const [shake, setShake] = useState(false);
  const [busy, setBusy] = useState(false);
  const [ref, setRef] = useState("");
  const [copied, setCopied] = useState(false);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const touch = (k: string) => setTouched((t) => (t.includes(k) ? t : [...t, k]));
  const country = getCountry(form.country);
  const visa = country?.visas.find((v) => v.type === form.visaType);

  const f = (k: string) => (form[k] ?? "").trim();
  const six = new Date(); six.setMonth(six.getMonth() + 6);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const E: Record<string, string> = {
    fullName: f("fullName").length >= 3 ? "" : "Enter your full name as on your passport.",
    email: /^\S+@\S+\.\S+$/.test(f("email")) ? "" : "Enter a valid email like name@example.com.",
    dob: f("dob") && new Date(f("dob")) < today ? "" : "Enter your date of birth.",
    passportNo: /^[A-Z0-9]{6,9}$/i.test(f("passportNo")) ? "" : "Passport number has 6 to 9 letters or digits.",
    expiry: f("expiry") && new Date(f("expiry")) > six ? "" : "Your passport must be valid for 6+ months.",
    nationality: f("nationality").length >= 2 ? "" : "Enter your nationality.",
    country: country ? "" : "Select a destination.",
    visaType: visa ? "" : "Choose a visa type.",
    arrival: f("arrival") && new Date(f("arrival")) >= today ? "" : "Pick an arrival date in the future.",
    agree: form.agree ? "" : "Please confirm to submit.",
  };
  const fp: FP = { form, set, touched, touch, E };
  const stepOk = FIELDS[step].every((k) => !E[k]);

  function next() {
    if (!stepOk) {
      setTouched((t) => Array.from(new Set([...t, ...FIELDS[step]])));
      setShake(true); setTimeout(() => setShake(false), 500);
      return;
    }
    setStep(step + 1);
  }
  function submit() {
    if (E.agree) { touch("agree"); return; }
    setBusy(true);
    setTimeout(() => {
      const r = "VP-" + Math.floor(100000 + Math.random() * 900000);
      addApp({ ref: r, name: f("fullName"), email: f("email").toLowerCase(), country: country?.name ?? "", countrySlug: form.country, visa: form.visaType, fee: visa?.fee ?? 0, arrival: f("arrival"), files: files.length, status: "Received", createdAt: new Date().toISOString() });
      setRef(r);
      setBusy(false);
    }, 1600);
  }
  const addFiles = (l: FileList | null) => { if (l) setFiles((x) => [...x, ...Array.from(l)]); };

  if (ref) return (
    <div className="mx-auto max-w-xl rounded-2xl bg-white p-10 text-center shadow-xl ring-1 ring-line">
      {Array.from({ length: 24 }).map((_, i) => (
        <span key={i} aria-hidden className="confetti" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 8) * 0.25}s`, background: CONF[i % 5], width: 8 + (i % 3) * 4, height: 12 + (i % 3) * 4, borderRadius: 2 }} />
      ))}
      <div className="mx-auto flex h-24 w-24 animate-pop items-center justify-center rounded-full bg-green-600 text-white"><Icon name="check" className="h-12 w-12" /></div>
      <h2 className="mt-6 font-display text-3xl font-semibold">Application submitted</h2>
      <p className="mt-2 text-lg text-mute">Your reference number</p>
      <p className="mt-1 font-display text-4xl font-semibold text-stamp">{ref}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button className="btn-ghost" onClick={() => { navigator.clipboard?.writeText(ref); setCopied(true); }}>{copied ? "Copied" : "Copy number"}</button>
        <Link href="/track" className="btn">Track application</Link><Link href="/account" className="btn-ghost">My applications</Link>
      </div>
    </div>
  );

  const rows: [string, string, number][] = [
    ["Full name", f("fullName"), 0], ["Email", f("email"), 0], ["Date of birth", f("dob"), 0],
    ["Passport number", f("passportNo").toUpperCase(), 1], ["Passport expiry", f("expiry"), 1], ["Nationality", f("nationality"), 1],
    ["Destination", country?.name ?? "", 2], ["Visa type", f("visaType"), 2], ["Arrival date", f("arrival"), 2], ["Documents", `${files.length} file${files.length === 1 ? "" : "s"}`, 2],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <div className={`rounded-2xl bg-white p-6 shadow-xl ring-1 ring-line sm:p-8 ${shake ? "animate-shake" : ""}`}>
        <ol className="relative mb-10 flex justify-between">
          <div className="absolute left-6 right-6 top-6 h-1 rounded bg-line" />
          <div className="absolute left-6 top-6 h-1 rounded bg-ocean transition-all duration-700" style={{ width: `calc((100% - 3rem) * ${step / 3})` }} />
          {STEPS.map(([icon, name], i) => (
            <li key={name} className="relative z-10 flex flex-col items-center gap-1">
              <button disabled={i > step} onClick={() => setStep(i)} aria-label={name}
                className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-xl transition duration-300 ${i < step ? "border-ocean bg-ocean font-semibold text-white hover:-translate-y-1" : i === step ? "animate-pulse-ring border-ocean bg-white" : "border-line bg-white text-mute"}`}>
                {i < step ? <Icon name="check" /> : <span className={i === step ? "animate-float" : ""}><Icon name={icon} /></span>}
              </button>
              <span className={`text-sm ${i === step ? "font-medium" : "text-mute"}`}>{name}</span>
            </li>
          ))}
        </ol>

        <div key={step} className="grid gap-5">
          {step === 0 && <>
            <R i={0}><Field {...fp} name="fullName" label="Full name" icon="user" /></R>
            <R i={1}><Field {...fp} name="email" label="Email address" icon="mail" type="email" /></R>
            <R i={2}><Field {...fp} name="dob" label="Date of birth" icon="calendar" type="date" /></R>
          </>}
          {step === 1 && <>
            <R i={0}><Field {...fp} name="passportNo" label="Passport number" icon="id" /></R>
            <R i={1}><Field {...fp} name="expiry" label="Passport expiry date" icon="clock" type="date" /></R>
            <R i={2}><Field {...fp} name="nationality" label="Nationality" icon="globe" /></R>
          </>}
          {step === 2 && <>
            <R i={0}>
              <select className="input h-16" aria-label="Destination" value={form.country} onChange={(e) => { set("country", e.target.value); set("visaType", ""); touch("country"); }}>
                <option value="">Where are you going?</option>
                {groups.map((g) => <optgroup key={g.id} label={g.title}>{byGroup(g.id).map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</optgroup>)}
              </select>
              {touched.includes("country") && E.country && <p className="mt-1 text-sm text-stamp">{E.country}</p>}
            </R>
            {country && (
              <div key={country.slug} className="grid gap-3 sm:grid-cols-3">
                {country.visas.map((v, i) => (
                  <button key={v.type} onClick={() => { set("visaType", v.type); touch("visaType"); }} aria-pressed={form.visaType === v.type}
                    className={`animate-rise rounded-xl border-2 p-4 text-left transition duration-200 hover:-translate-y-1 hover:shadow-lg ${form.visaType === v.type ? "scale-[1.03] border-ocean bg-sky shadow-lg" : "border-line"}`} style={{ animationDelay: `${i * 0.1}s` }}>
                    <p className="font-medium">{v.type}</p>
                    <p className="font-display text-2xl font-semibold text-stamp">${v.fee}</p>
                    <p className="text-sm text-mute">{v.days}</p>
                  </button>
                ))}
              </div>
            )}
            {country && touched.includes("visaType") && E.visaType && <p className="text-sm text-stamp">{E.visaType}</p>}
            <R i={2}><Field {...fp} name="arrival" label="Arrival date" icon="plane" type="date" /></R>
            <R i={3}>
              <label onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
                className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed p-8 text-center transition duration-200 ${drag ? "scale-[1.02] border-ocean bg-sky" : "border-line hover:border-ocean hover:bg-sky/60"}`}>
                <span className="animate-float text-ocean" aria-hidden><Icon name="file" className="h-10 w-10" /></span>
                <span className="font-medium">Drop passport scan and photo here</span>
                <span className="text-sm text-mute">or click to browse</span>
                <input type="file" multiple className="sr-only" onChange={(e) => addFiles(e.target.files)} />
              </label>
              <ul className="mt-3 space-y-2">
                {files.map((file, i) => (
                  <li key={file.name + i} className="flex animate-rise items-center justify-between rounded-lg bg-sky px-4 py-2">
                    <span className="truncate"><Icon name="paperclip" className="mr-1 inline h-4 w-4" />{file.name} <span className="text-sm text-mute">({Math.max(1, Math.round(file.size / 1024))} KB)</span></span>
                    <button aria-label={`Remove ${file.name}`} className="ml-3 font-semibold text-stamp transition hover:scale-125" onClick={() => setFiles((x) => x.filter((_, j) => j !== i))}><Icon name="x" className="h-4 w-4" /></button>
                  </li>
                ))}
              </ul>
            </R>
          </>}
          {step === 3 && <>
            <dl className="divide-y divide-line rounded-xl border border-line">
              {rows.map(([l, v, s], i) => (
                <div key={l} className="flex animate-rise items-center justify-between gap-3 px-4 py-3" style={{ animationDelay: `${i * 0.05}s` }}>
                  <dt className="text-mute">{l}</dt>
                  <dd className="flex items-center gap-3 font-medium">{v || "-"}<button className="text-sm font-medium text-ocean hover:underline" onClick={() => setStep(s)}>Edit</button></dd>
                </div>
              ))}
            </dl>
            <p className="flex items-center justify-between rounded-xl bg-sky p-4 text-lg">Total fee <b className="font-display text-3xl text-stamp">${visa?.fee ?? 0}</b></p>
            <label className="flex cursor-pointer items-start gap-3">
              <input type="checkbox" className="mt-1 h-5 w-5 accent-[#C23B2E]" checked={!!form.agree} onChange={(e) => { set("agree", e.target.checked ? "1" : ""); touch("agree"); }} />
              <span>I confirm that all details are correct and match my passport.</span>
            </label>
            {touched.includes("agree") && E.agree && <p className="text-sm text-stamp">{E.agree}</p>}
          </>}
        </div>

        <div className="mt-8 flex justify-between">
          <button className="btn-ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
          {step < 3
            ? <button className="btn" onClick={next}>Continue</button>
            : <button className="btn min-w-48" disabled={busy} onClick={submit}>{busy ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" /> : "Submit application"}</button>}
        </div>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl bg-gradient-to-br from-ink to-ocean p-6 text-white shadow-xl">
          <div className="flex justify-center">{country ? <Flag code={country.code} size="lg" /> : <span className="animate-float text-white/90" aria-hidden><Icon name="globe" className="h-20 w-20" /></span>}</div>
          <h3 className="mt-5 text-center font-display text-2xl font-semibold">{country?.name ?? "Pick a destination"}</h3>
          <dl className="mt-4 space-y-2 text-white/90">
            <div className="flex justify-between"><dt>Visa</dt><dd className="font-medium">{visa?.type ?? "-"}</dd></div>
            <div className="flex justify-between"><dt>Processing</dt><dd className="font-medium">{visa?.days ?? "-"}</dd></div>
            <div className="flex justify-between"><dt>Fee</dt><dd key={visa?.fee} className="animate-pop font-display text-xl font-semibold">{visa ? `$${visa.fee}` : "-"}</dd></div>
          </dl>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20"><div className="h-full rounded-full bg-white transition-all duration-700" style={{ width: `${((step + 1) / 4) * 100}%` }} /></div>
          <p className="mt-1 text-sm text-white/70">Step {step + 1} of 4</p>
          <p key={step} className="animate-rise mt-4 rounded-lg bg-white/10 p-3 text-sm"><Icon name="bulb" className="mr-2 inline h-4 w-4" />{TIPS[step]}</p>
        </div>
      </aside>
    </div>
  );
}

export default function Apply() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-ink via-ink to-ocean pb-20 pt-12 text-white">
        <span aria-hidden className="absolute right-[10%] top-8 hidden animate-float text-white/80 md:block"><Icon name="plane" className="h-14 w-14" /></span>
        <span aria-hidden className="absolute bottom-6 right-[30%] hidden animate-float text-white/80 md:block" style={{ animationDelay: "1s" }}><Icon name="id" className="h-12 w-12" /></span>
        <div className="mx-auto max-w-[120rem] sm:px-8 px-4">
          <h1 className="animate-rise font-display text-4xl font-semibold sm:text-5xl">Apply for a visa</h1>
          <p className="animate-rise mt-2 text-lg text-white/80" style={{ animationDelay: ".15s" }}>Four quick steps. Takes about five minutes.</p>
        </div>
      </section>
      <div className="relative z-10 mx-auto -mt-12 max-w-[120rem] sm:px-8 px-4 pb-16">
        <Suspense fallback={<p>Loading form...</p>}><ApplyForm /></Suspense>
      </div>
    </>
  );
}
