import { desc } from "drizzle-orm";

import { db } from "@/db";
import { posts } from "@/db/schema";
import { PostManager, AdminPost } from "@/components/admin/PostManager";

export const revalidate = 0;

export default async function AdminPage() {
  const results = await db
    .select()
    .from(posts)
    .orderBy(desc(posts.updatedAt));

  const adminPosts: AdminPost[] = results.map((post) => ({
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    status: post.status as AdminPost["status"],
    publishedAt: post.publishedAt,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
  }));

  return <PostManager posts={adminPosts} />;
}
