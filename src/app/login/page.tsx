"use client";
import Icon from "@/components/Icon";
import Link from "next/link";
import { useState } from "react";
import Flag from "@/components/Flag";
import { googleSignIn, logIn, signUp as signUpUser } from "@/lib/store";

export default function Login() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [user, setUser] = useState("");
  const [authErr, setAuthErr] = useState("");

  const signup = mode === "signup";
  const E = {
    name: !signup || name.trim().length >= 2 ? "" : "Enter your name.",
    email: /^\S+@\S+\.\S+$/.test(email.trim()) ? "" : "Enter a valid email like name@example.com.",
    pw: pw.length >= 8 ? "" : "Password needs at least 8 characters.",
  };
  const bad = !!(E.name || E.email || E.pw);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    setAuthErr("");
    if (bad) return;
    setBusy(true);
    setTimeout(() => {
      if (signup) setUser(signUpUser(name, email).name);
      else {
        const u = logIn(email);
        if (!u) { setAuthErr("No account found with this email. Please sign up first."); setBusy(false); return; }
        setUser(u.name);
      }
      setBusy(false);
    }, 1000);
  }

  const err = (m: string) => tried && m && <p className="mt-1 animate-rise text-sm text-stamp" role="alert">{m}</p>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="grid overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-line md:grid-cols-2">
        <div className="relative hidden flex-col justify-between bg-gradient-to-br from-ink to-ocean p-8 text-white md:flex">
          <div>
            <h2 className="font-display text-3xl font-semibold">Your visa applications, in one place</h2>
            <p className="mt-3 text-white/80">Save your details, continue where you left off and track every status.</p>
          </div>
          <div className="my-8 grid grid-cols-3 gap-4">
            {["ae", "gb", "us", "jp", "tr", "fr"].map((c, i) => <div key={c} className="flex justify-center"><Flag code={c} delay={i * 0.4} /></div>)}
          </div>
        </div>

        <div className="p-8">
          {user ? (
            <div className="animate-rise py-10 text-center">
              <div className="mx-auto flex h-20 w-20 animate-pop items-center justify-center rounded-full bg-green-600 text-white"><Icon name="check" className="h-10 w-10" /></div>
              <h1 className="mt-5 font-display text-2xl font-semibold">{signup ? "Account created" : "Welcome back"}, {user}</h1>
              <div className="mt-6 flex justify-center gap-3"><Link href="/apply" className="btn">Start application</Link><Link href="/account" className="btn-ghost">My account</Link></div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="relative grid grid-cols-2 rounded-xl bg-sky p-1 text-center font-medium">
                <span className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-lg bg-white shadow transition-transform duration-300 ${signup ? "translate-x-full" : ""}`} />
                <button type="button" className="relative py-2" onClick={() => setMode("login")}>Log in</button>
                <button type="button" className="relative py-2" onClick={() => setMode("signup")}>Sign up</button>
              </div>
              <h1 key={mode} className="mt-6 animate-rise font-display text-2xl font-semibold">{signup ? "Create your account" : "Log in to your account"}</h1>
              <button type="button" disabled={busy} onClick={() => { setBusy(true); setTimeout(() => { setUser(googleSignIn().name); setBusy(false); }, 1000); }}
                className="mt-5 flex w-full items-center justify-center gap-3 rounded-lg border border-line bg-white px-5 py-3 font-medium transition duration-200 hover:-translate-y-1 hover:border-ocean hover:shadow-md disabled:opacity-50">
                <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" /><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" /><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z" /><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" /></svg>
                Continue with Google
              </button>
              <div className="my-5 flex items-center gap-3 text-sm text-mute"><span className="h-px flex-1 bg-line" />or use email<span className="h-px flex-1 bg-line" /></div>
              <div key={mode + "f"} className="grid animate-rise gap-4">
                {signup && <label className="block"><span className="mb-1 block text-sm font-medium">Full name</span><input className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />{err(E.name)}</label>}
                <label className="block"><span className="mb-1 block text-sm font-medium">Email</span><input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />{err(E.email)}</label>
                <label className="block"><span className="mb-1 block text-sm font-medium">Password</span>
                  <span className="relative block">
                    <input className="input !pr-16" type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete={signup ? "new-password" : "current-password"} />
                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-ocean" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
                  </span>{err(E.pw)}
                </label>
              </div>
              {!signup && <div className="mt-3 flex justify-between text-sm"><label className="flex items-center gap-2"><input type="checkbox" className="accent-[#C23B2E]" /> Remember me</label><Link href="/contact" className="text-ocean hover:underline">Forgot password?</Link></div>}
              {authErr && <p className="mt-4 animate-rise text-sm text-stamp" role="alert">{authErr}</p>}
              <button className="btn mt-6 w-full" disabled={busy}>{busy ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" /> : signup ? "Create account" : "Log in"}</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
