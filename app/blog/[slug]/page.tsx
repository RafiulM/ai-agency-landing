import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { db } from "@/db";
import { posts } from "@/db/schema";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 0;

async function getPost(slug: string) {
  const result = await db
    .select()
    .from(posts)
    .where(eq(posts.slug, slug))
    .limit(1);

  return result[0];
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post || post.status !== "published") {
    return {
      title: "Artikel tidak ditemukan | AI Agency",
    };
  }

  return {
    title: `${post.title} | AI Agency Blog`,
    description: post.excerpt,
  };
}

export default async function BlogArticle({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post || post.status !== "published") {
    notFound();
  }

  const publishedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <article className="mx-auto max-w-3xl px-4 py-20 sm:px-8">
        <p className="text-sm uppercase tracking-[0.4em] text-primary">
          Blog
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight">
          {post.title}
        </h1>
        <p className="mt-4 text-slate-300">{post.excerpt}</p>
        {publishedDate ? (
          <p className="mt-6 text-sm text-slate-400">
            Dipublikasikan pada {publishedDate}
          </p>
        ) : null}

        <div className="mt-12 prose prose-invert max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>
      </article>
    </main>
  );
}
