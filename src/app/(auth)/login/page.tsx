"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [signUp, setSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError(""); setMessage("");
    const supabase = createSupabaseBrowserClient();
    const result = signUp ? await supabase.auth.signUp({ email, password }) : await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (result.error) { setError(result.error.message); return; }
    if (signUp && !result.data.session) { setMessage("Check your email to confirm your account, then sign in."); return; }
    router.push("/account"); router.refresh();
  }
  return <main className="mx-auto max-w-md px-4 py-12 sm:py-20"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-ghee-amber">Your Dairi</p><h1 className="mt-2 font-display text-4xl font-semibold text-pail-blue">{signUp ? "Create an account" : "Welcome back"}</h1><p className="mt-3 leading-7 text-ink-muted">Use your email to view your Dairi orders and account details.</p><form onSubmit={submit} className="mt-8 space-y-5 rounded-2xl border border-border bg-surface p-6 shadow-soft"><label className="block text-sm font-semibold text-ink">Email<input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 block min-h-11 w-full rounded-xl border border-border bg-white px-3 text-base outline-none focus:border-pail-blue focus:ring-2 focus:ring-pail-blue/30" /></label><label className="block text-sm font-semibold text-ink">Password<input required minLength={6} type="password" autoComplete={signUp ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 block min-h-11 w-full rounded-xl border border-border bg-white px-3 text-base outline-none focus:border-pail-blue focus:ring-2 focus:ring-pail-blue/30" /></label>{error && <p role="alert" className="text-sm text-red-700">{error}</p>}{message && <p role="status" className="text-sm text-green-800">{message}</p>}<Button type="submit" className="w-full" disabled={loading}>{loading ? "Please wait…" : signUp ? "Create account" : "Sign in"}</Button></form><button type="button" onClick={() => { setSignUp((value) => !value); setError(""); setMessage(""); }} className="mt-5 text-sm font-semibold text-pail-blue underline-offset-4 hover:underline">{signUp ? "Already have an account? Sign in" : "New to Dairi? Create an account"}</button></main>;
}

