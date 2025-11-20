import { ReactNode } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { SignOutButton } from "@/components/admin/SignOutButton";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect(`/login?next=/admin`);
  }

  const user = session.user;

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="relative isolate">
        <div className="absolute inset-0 -z-10 opacity-40">
          <div className="absolute -top-20 left-10 h-72 w-72 rounded-full bg-primary/40 blur-3xl" />
          <div className="absolute top-40 right-0 h-80 w-80 rounded-full bg-secondary/30 blur-3xl" />
        </div>

        <header className="flex flex-wrap items-center justify-between gap-4 px-6 py-6 md:px-12">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
              Admin Panel
            </p>
            <h1 className="text-3xl font-semibold">Blog CMS Dashboard</h1>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <div>
              <p className="text-sm font-medium">{user.name ?? "Admin"}</p>
              <p className="text-xs text-slate-400">{user.email}</p>
            </div>
            <SignOutButton />
          </div>
        </header>

        <section className="px-6 pb-16 md:px-12">{children}</section>
      </div>
    </main>
  );
}
