import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { posts } from "@/db/schema";

export const metadata: Metadata = {
  title: "Blog | AI Agency",
  description:
    "Kumpulan artikel dan insight terbaru seputar automasi AI, pengembangan produk, dan inovasi digital dari AI Agency.",
};

function formatDate(value: string | null) {
  if (!value) return "Sedang dijadwalkan";
  return new Date(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPage() {
  const publishedPosts = await db
    .select()
    .from(posts)
    .where(eq(posts.status, "published"))
    .orderBy(desc(posts.publishedAt), desc(posts.updatedAt));

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative isolate overflow-hidden px-4 py-24 sm:px-8">
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-primary/40 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-secondary/30 blur-3xl" />
        </div>
        <div className="mx-auto max-w-4xl text-center space-y-6">
          <p className="text-sm uppercase tracking-[0.4em] text-primary">
            Blog
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold">
            Cerita di balik produk dan eksperimen AI terbaru kami
          </h1>
          <p className="text-lg text-slate-300">
            Insight, best-practice, dan studi kasus nyata tentang bagaimana kami
            mempercepat peluncuran solusi AI untuk klien.
          </p>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {publishedPosts.length === 0 ? (
            <p className="col-span-full rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-slate-300">
              Belum ada artikel yang dipublikasikan. Kunjungi lagi nanti!
            </p>
          ) : (
            publishedPosts.map((post) => (
              <Link
                href={`/blog/${post.slug}`}
                key={post.id}
                className="group rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-900/20 p-6 transition hover:border-white/30"
              >
                <p className="text-sm text-slate-400">{formatDate(post.publishedAt)}</p>
                <h2 className="mt-3 text-2xl font-semibold group-hover:text-primary">
                  {post.title}
                </h2>
                <p className="mt-4 text-slate-300 line-clamp-3">{post.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Baca selengkapnya
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
