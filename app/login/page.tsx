import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Masuk Admin | AI Agency",
};

const signupEnabled = process.env.SIGNUP_ENABLED === "true";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4 py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 blur-3xl opacity-40 w-96 h-96 bg-primary/40 left-1/3" />
        <div className="absolute bottom-0 blur-3xl opacity-40 w-96 h-96 bg-secondary/30 left-10" />
        <div className="absolute -right-10 top-20 blur-3xl opacity-30 w-72 h-72 bg-fuchsia-500/40" />
      </div>

      <div className="relative z-10 max-w-4xl w-full grid gap-12 md:grid-cols-[1.25fr_1fr]">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
            AI Agency
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
            Dashboard Admin untuk publikasi blog super cepat
          </h1>
          <p className="text-lg text-slate-300">
            Masuk untuk mulai menulis artikel, preview markdown secara instan,
            dan publikasikan ke halaman blog landing page Anda.
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            <span className="px-4 py-2 rounded-full border border-white/10">
              Markdown Live Preview
            </span>
            <span className="px-4 py-2 rounded-full border border-white/10">
              Drizzle + SQLite
            </span>
            <span className="px-4 py-2 rounded-full border border-white/10">
              Better Auth
            </span>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-8 text-center text-slate-400">
              Memuat formulir...
            </div>
          }
        >
          <div className="space-y-4">
            <LoginForm />
            {signupEnabled ? (
              <p className="text-center text-sm text-slate-400">
                Belum punya akun?{" "}
                <Link
                  href="/signup"
                  className="text-primary hover:text-primary/80"
                >
                  Daftar di sini
                </Link>
              </p>
            ) : null}
          </div>
        </Suspense>
      </div>
    </main>
  );
}
