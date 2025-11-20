"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "@uiw/react-md-editor/markdown-editor.css";

import {
  deletePostAction,
  savePostAction,
  setPostStatusAction,
} from "@/app/(dashboard)/admin/actions";
import { slugify } from "@/lib/blog";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), {
  ssr: false,
  loading: () => (
    <div className="h-[360px] rounded-3xl border border-white/10 bg-slate-900/40 animate-pulse" />
  ),
});

export type AdminPost = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  status: "draft" | "published";
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

type FormState = {
  id?: number;
  title: string;
  slug: string;
  content: string;
  status: "draft" | "published";
};

const emptyForm: FormState = {
  title: "",
  slug: "",
  content: "",
  status: "draft",
};

export function PostManager({ posts }: { posts: AdminPost[] }) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<number | undefined>(
    posts[0]?.id
  );
  const [formState, setFormState] = useState<FormState>(
    posts[0]
      ? {
          id: posts[0].id,
          title: posts[0].title,
          slug: posts[0].slug,
          content: posts[0].content,
          status: posts[0].status,
        }
      : emptyForm
  );
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedPost = useMemo(
    () => posts.find((post) => post.id === selectedId),
    [posts, selectedId]
  );

  function resetForm() {
    setSelectedId(undefined);
    setFormState(emptyForm);
  }

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setFormState((prev) => ({
      ...prev,
      [key]: value,
      ...(key === "title" && !prev.id && !prev.slug
        ? { slug: slugify(value as string) }
        : {}),
    }));
  }

  function handleSave(statusOverride?: "draft" | "published") {
    startTransition(async () => {
      try {
        setError(null);
        setMessage(null);
        await savePostAction({
          ...formState,
          status: statusOverride ?? formState.status,
        });
        router.refresh();
        resetForm();
        setMessage("Berhasil disimpan. Memuat ulang...");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Gagal menyimpan");
      }
    });
  }

  function handleDelete() {
    if (!formState.id) return;
    const confirmed = window.confirm("Hapus artikel ini?");
    if (!confirmed) return;

    startTransition(async () => {
      try {
        setError(null);
        setMessage(null);
        await deletePostAction(formState.id!);
        resetForm();
        router.refresh();
        setMessage("Post dihapus. Memuat ulang...");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Gagal menghapus");
      }
    });
  }

  function toggleStatus() {
    if (!formState.id) {
      handleSave(formState.status === "draft" ? "published" : "draft");
      return;
    }

    startTransition(async () => {
      try {
        setError(null);
        setMessage(null);
        const nextStatus =
          formState.status === "draft" ? "published" : "draft";
        await setPostStatusAction(formState.id!, nextStatus);
        router.refresh();
        resetForm();
        setMessage("Status diperbarui. Memuat ulang...");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Gagal update status");
      }
    });
  }

  const isEditingExisting = Boolean(formState.id);
  const lastUpdatedISO = isEditingExisting
    ? selectedPost?.updatedAt ?? new Date().toISOString()
    : null;

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <aside className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Postingan</h2>
          <button
            onClick={resetForm}
            className="text-sm text-primary hover:text-primary/80"
          >
            + Baru
          </button>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-900/40 divide-y divide-white/5 max-h-[70vh] overflow-auto">
          {posts.length === 0 ? (
            <p className="p-6 text-sm text-slate-400">
              Belum ada artikel. Buat post perdana Anda!
            </p>
          ) : (
            posts.map((post) => (
              <button
                key={post.id}
                onClick={() => {
                  setSelectedId(post.id);
                  setFormState({
                    id: post.id,
                    title: post.title,
                    slug: post.slug,
                    content: post.content,
                    status: post.status,
                  });
                }}
                className={`w-full text-left px-5 py-4 transition hover:bg-white/5 ${
                  selectedId === post.id ? "bg-white/5" : ""
                }`}
              >
                <p className="font-semibold truncate">{post.title}</p>
                <div className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                  <span
                    className={`px-2 py-0.5 rounded-full border ${
                      post.status === "published"
                        ? "border-emerald-400/40 text-emerald-300"
                        : "border-amber-400/40 text-amber-300"
                    }`}
                  >
                    {post.status === "published" ? "Published" : "Draft"}
                  </span>
                  <span>{new Date(post.updatedAt).toLocaleDateString()}</span>
                </div>
              </button>
            ))
          )}
        </div>
      </aside>

      <section className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label className="text-sm text-slate-400">Judul</label>
              <input
                value={formState.title}
                onChange={(event) => updateField("title", event.target.value)}
                placeholder="Judul artikel"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400">Slug</label>
              <input
                value={formState.slug}
                onChange={(event) => updateField("slug", event.target.value)}
                placeholder="otomatis-dari-judul"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <div className="space-y-4">
            <label className="text-sm text-slate-400">Status</label>
            <div className="flex gap-3">
              {(["draft", "published"] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => updateField("status", status)}
                  className={`flex-1 rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                    formState.status === status
                      ? "border-white bg-white text-slate-900"
                      : "border-white/10 bg-white/5 text-white"
                  }`}
                >
                  {status === "draft" ? "Draft" : "Publish"}
                </button>
              ))}
            </div>
            <div className="flex gap-3 text-sm text-slate-400">
              {lastUpdatedISO ? (
                <span>Terakhir: {new Date(lastUpdatedISO).toLocaleString()}</span>
              ) : (
                <span>Belum disimpan</span>
              )}
            </div>
          </div>
        </div>

        <div data-color-mode="dark" className="rounded-3xl overflow-hidden border border-white/10">
          <MDEditor
            height={360}
            value={formState.content}
            onChange={(value) => updateField("content", value ?? "")}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <label className="text-sm text-slate-400">Preview</label>
            <div className="prose prose-invert max-w-none rounded-3xl border border-white/10 bg-slate-900/40 p-6">
              {formState.content ? (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {formState.content}
                </ReactMarkdown>
              ) : (
                <p className="text-slate-500">Mulai menulis untuk melihat preview markdown.</p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm text-slate-400">Ringkasan</label>
            <p className="rounded-3xl border border-white/10 bg-slate-900/40 p-4 text-sm text-slate-300">
              Slug: <span className="font-mono">/blog/{formState.slug || "slug"}</span>
              <br />
              Status: {formState.status === "published" ? "Publik" : "Draft"}
              <br />
              Panjang konten: {formState.content.length} karakter
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleSave("draft")}
                disabled={isPending}
                className="flex-1 rounded-2xl border border-white/20 bg-white/5 px-4 py-3 font-semibold text-white transition hover:bg-white/10 disabled:opacity-60"
              >
                Simpan Draft
              </button>
              <button
                type="button"
                onClick={() => handleSave("published")}
                disabled={isPending}
                className="flex-1 rounded-2xl bg-white px-4 py-3 font-semibold text-slate-900 transition hover:bg-slate-200 disabled:opacity-60"
              >
                Publikasikan
              </button>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={toggleStatus}
                disabled={!formState.id || isPending}
                className="flex-1 rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-200 hover:bg-white/5 disabled:opacity-50"
              >
                {formState.status === "published"
                  ? "Kembalikan ke Draft"
                  : "Tandai Published"}
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={!formState.id || isPending}
                className="flex-1 rounded-2xl border border-red-500/40 px-4 py-3 text-sm text-red-300 hover:bg-red-500/10 disabled:opacity-50"
              >
                Hapus
              </button>
            </div>
            {message && (
              <p className="text-sm text-emerald-300">{message}</p>
            )}
            {error && (
              <p className="text-sm text-red-400">{error}</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
