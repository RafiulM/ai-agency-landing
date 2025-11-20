"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";

export function SignupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
    });

    if (error) {
      setError(error.message ?? "Registrasi gagal. Coba lagi.");
      setIsSubmitting(false);
      return;
    }

    setSuccess("Akun berhasil dibuat! Mengarahkan ke halaman login...");
    setTimeout(() => {
      router.push("/login");
    }, 1000);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full space-y-6 bg-slate-900/50 p-8 rounded-3xl border border-white/5 shadow-2xl"
    >
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium text-slate-200">
          Nama Lengkap
        </label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Nama Admin"
          required
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-slate-200">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          autoComplete="email"
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="admin@example.com"
          required
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="text-sm font-medium text-slate-200"
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          autoComplete="new-password"
          onChange={(event) => setPassword(event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Minimal 8 karakter"
          required
          minLength={8}
        />
      </div>

      {error ? (
        <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/30 rounded-2xl px-4 py-3">
          {error}
        </p>
      ) : null}

      {success ? (
        <p className="text-sm text-emerald-300 bg-emerald-400/10 border border-emerald-400/30 rounded-2xl px-4 py-3">
          {success}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-2xl bg-white text-slate-950 py-3 font-semibold text-lg transition hover:bg-slate-200 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Memproses..." : "Buat Akun"}
      </button>
    </form>
  );
}
