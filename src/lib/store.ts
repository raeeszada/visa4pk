import { useEffect, useState } from "react";

// Temporary browser-only data layer (localStorage). Replace these functions with API calls when the backend is ready.
export type Status = "Received" | "Documents verified" | "Processing" | "Approved" | "Rejected";
export const STATUSES: Status[] = ["Received", "Documents verified", "Processing", "Approved", "Rejected"];
export type App = { ref: string; name: string; email: string; country: string; countrySlug: string; visa: string; fee: number; arrival: string; files: number; status: Status; createdAt: string };
export type User = { name: string; email: string; provider: "email" | "google" };

const APPS = "vp_apps", SESSION = "vp_user", USERS = "vp_users";
function read<T>(k: string, d: T): T { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } }
function write(k: string, v: unknown) { try { localStorage.setItem(k, JSON.stringify(v)); window.dispatchEvent(new Event("vp-store")); } catch { /* storage unavailable */ } }
const norm = (e: string) => e.trim().toLowerCase();

export const getApps = () => read<App[]>(APPS, []);
export const addApp = (a: App) => write(APPS, [a, ...getApps()]);
export const setStatus = (ref: string, status: Status) => write(APPS, getApps().map((a) => (a.ref === ref ? { ...a, status } : a)));

export const getUser = () => read<User | null>(SESSION, null);
export const logout = () => write(SESSION, null);
export function signUp(name: string, email: string): User {
  const all = read<User[]>(USERS, []);
  const u = all.find((x) => x.email === norm(email)) ?? { name: name.trim(), email: norm(email), provider: "email" as const };
  if (!all.includes(u)) write(USERS, [...all, u]);
  write(SESSION, u);
  return u;
}
export function logIn(email: string): User | null {
  const u = read<User[]>(USERS, []).find((x) => x.email === norm(email));
  if (u) write(SESSION, u);
  return u ?? null;
}
// Simulated Google sign-in: creates the account automatically if it does not exist. Real Google OAuth comes with the backend.
export function googleSignIn(): User {
  const all = read<User[]>(USERS, []);
  const email = "google.user@gmail.com";
  let u = all.find((x) => x.email === email);
  if (!u) { u = { name: "Google user", email, provider: "google" }; write(USERS, [...all, u]); }
  write(SESSION, u);
  return u;
}

export function useStore<T>(get: () => T, init: T): T {
  const [v, setV] = useState<T>(init);
  useEffect(() => {
    const f = () => setV(get());
    f();
    window.addEventListener("vp-store", f);
    window.addEventListener("storage", f);
    return () => { window.removeEventListener("vp-store", f); window.removeEventListener("storage", f); };
  }, [get]);
  return v;
}
