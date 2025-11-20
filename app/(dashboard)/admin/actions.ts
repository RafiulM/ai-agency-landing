"use server";

import { auth } from "@/auth";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { createExcerpt, slugify } from "@/lib/blog";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";

const postInputSchema = z.object({
  id: z.number().optional(),
  title: z.string().min(3, "Judul minimal 3 karakter"),
  slug: z.string().optional(),
  content: z.string().min(20, "Konten minimal 20 karakter"),
  status: z.enum(["draft", "published"]).optional(),
});

async function ensureSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("Unauthorized");
  }

  return session.user;
}

function scheduleRevalidate(slug?: string) {
  revalidatePath("/admin");
  revalidatePath("/blog");
  if (slug) {
    revalidatePath(`/blog/${slug}`);
  }
}

export async function savePostAction(rawInput: z.input<typeof postInputSchema>) {
  await ensureSession();
  const parsed = postInputSchema.parse(rawInput);

  const nextSlug = parsed.slug?.length
    ? slugify(parsed.slug)
    : slugify(parsed.title);
  if (!nextSlug) {
    throw new Error("Slug tidak valid");
  }

  const now = new Date().toISOString();
  const excerpt = createExcerpt(parsed.content);
  const desiredStatus = parsed.status ?? "draft";

  const existingWithSlug = await db
    .select({ id: posts.id })
    .from(posts)
    .where(eq(posts.slug, nextSlug));

  if (
    existingWithSlug.length &&
    (!parsed.id || existingWithSlug[0].id !== parsed.id)
  ) {
    throw new Error("Slug sudah digunakan");
  }

  if (parsed.id) {
    const record = await db
      .select()
      .from(posts)
      .where(eq(posts.id, parsed.id))
      .limit(1);

    if (!record.length) {
      throw new Error("Post tidak ditemukan");
    }

    const current = record[0];
    const publishedAt =
      desiredStatus === "published"
        ? current.publishedAt ?? now
        : null;

    await db
      .update(posts)
      .set({
        title: parsed.title,
        slug: nextSlug,
        content: parsed.content,
        excerpt,
        status: desiredStatus,
        publishedAt,
        updatedAt: now,
      })
      .where(eq(posts.id, parsed.id));

    scheduleRevalidate(current.slug);
    if (current.slug !== nextSlug) {
      scheduleRevalidate(nextSlug);
    }
    return { success: true } as const;
  }

  const publishedAt = desiredStatus === "published" ? now : null;

  await db.insert(posts).values({
    title: parsed.title,
    slug: nextSlug,
    content: parsed.content,
    excerpt,
    status: desiredStatus,
    publishedAt,
    createdAt: now,
    updatedAt: now,
  });

  scheduleRevalidate(nextSlug);
  return { success: true } as const;
}

export async function setPostStatusAction(id: number, status: "draft" | "published") {
  await ensureSession();

  const record = await db
    .select()
    .from(posts)
    .where(eq(posts.id, id))
    .limit(1);

  if (!record.length) {
    throw new Error("Post tidak ditemukan");
  }

  const now = new Date().toISOString();
  await db
    .update(posts)
    .set({
      status,
      publishedAt: status === "published" ? record[0].publishedAt ?? now : null,
      updatedAt: now,
    })
    .where(eq(posts.id, id));

  scheduleRevalidate(record[0].slug);
  return { success: true } as const;
}

export async function deletePostAction(id: number) {
  await ensureSession();

  const record = await db
    .select()
    .from(posts)
    .where(eq(posts.id, id))
    .limit(1);

  if (!record.length) {
    throw new Error("Post tidak ditemukan");
  }

  await db.delete(posts).where(eq(posts.id, id));
  scheduleRevalidate(record[0].slug);
  return { success: true } as const;
}
