"use client";

import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import {
  fetchAdminRows,
  insertAdminRow,
  updateAdminRow,
} from "@/lib/supabase/adminAuth";
import type { BlogPostRecord } from "@/types/admin";
import { AdminEmptyState } from "./AdminEmptyState";
import { AdminFileUploadField } from "./AdminFileUploadField";
import { StatusBadge } from "./StatusBadge";

type BlogFormState = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string;
  author: string;
  status: "draft" | "published";
  seo_title: string;
  seo_description: string;
  keywordsText: string;
  published_at: string;
};

const emptyBlogForm: BlogFormState = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  cover_image: "",
  author: "B.Idea Team",
  status: "draft",
  seo_title: "",
  seo_description: "",
  keywordsText: "",
  published_at: "",
};

const blogSelect = [
  "id",
  "title",
  "slug",
  "excerpt",
  "content",
  "cover_image",
  "author",
  "status",
  "seo_title",
  "seo_description",
  "keywords",
  "published_at",
  "created_at",
  "updated_at",
].join(",");

export function BlogManager() {
  const [posts, setPosts] = useState<BlogPostRecord[]>([]);
  const [selectedPost, setSelectedPost] = useState<BlogPostRecord | null>(null);
  const [formState, setFormState] = useState<BlogFormState>(emptyBlogForm);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const applyPostRows = useCallback((rows: BlogPostRecord[]) => {
    setPosts(rows);
  }, []);

  const fetchPosts = useCallback(async () => {
    const query = statusFilter === "all" ? "" : `status=eq.${statusFilter}`;
    return fetchAdminRows<BlogPostRecord>("blog_posts", blogSelect, 100, query);
  }, [statusFilter]);

  useEffect(() => {
    let isActive = true;

    async function load() {
      const rows = await fetchPosts();

      if (!isActive) {
        return;
      }

      applyPostRows(rows);
      setIsLoading(false);
    }

    load();

    return () => {
      isActive = false;
    };
  }, [applyPostRows, fetchPosts, refreshKey]);

  const filteredPosts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return posts;
    }

    return posts.filter((post) =>
      [post.title, post.slug, post.excerpt, post.author]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [posts, search]);

  function handleFieldChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;

    setFormState((current) => ({
      ...current,
      [name]: value,
      slug:
        name === "title" && !current.id
          ? createSlug(value)
          : name === "slug"
            ? createSlug(value)
            : current.slug,
    }));
  }

  function handleNewPost() {
    setSelectedPost(null);
    setFormState(emptyBlogForm);
    setMessage("");
  }

  function handleSelectPost(post: BlogPostRecord) {
    setSelectedPost(post);
    setFormState(postToFormState(post));
    setMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setMessage("");

    try {
      const keywords = formState.keywordsText
        .split(",")
        .map((keyword) => keyword.trim())
        .filter(Boolean);

      const payload = {
        title: formState.title,
        slug: formState.slug,
        excerpt: formState.excerpt,
        content: formState.content,
        cover_image: formState.cover_image || null,
        author: formState.author || null,
        status: formState.status,
        seo_title: formState.seo_title || null,
        seo_description: formState.seo_description || null,
        keywords,
        published_at:
          formState.status === "published"
            ? formState.published_at || new Date().toISOString()
            : null,
      };

      if (formState.id) {
        await updateAdminRow("blog_posts", formState.id, payload);
        setMessage("Blog post updated.");
      } else {
        await insertAdminRow("blog_posts", payload);
        setMessage("Blog post created.");
      }

      const rows = await fetchPosts();
      applyPostRows(rows);
      const nextPost =
        rows.find((row) => row.slug === payload.slug) ?? rows[0] ?? null;
      setSelectedPost(nextPost);
      setFormState(nextPost ? postToFormState(nextPost) : emptyBlogForm);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not save blog post.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_500px]">
      <section className="min-w-0 rounded-2xl border border-white/10 bg-[#111111] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Blog Posts</h2>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              Manage drafts, published SEO posts, metadata, and keywords.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleNewPost}
              className="rounded-full bg-[#00D4FF] px-4 py-2 text-sm font-semibold text-[#050505] transition hover:bg-white"
            >
              New Post
            </button>
            <button
              type="button"
              onClick={() => {
                setIsLoading(true);
                setRefreshKey((current) => current + 1);
              }}
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-[#00D4FF]"
            >
              Refresh
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-[1fr_180px]">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search title, slug, author"
            className="rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6F6F6F] focus:border-[#00D4FF]"
          />
          <select
            value={statusFilter}
            onChange={(event) => {
              setIsLoading(true);
              setStatusFilter(event.target.value);
            }}
            className="rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00D4FF]"
          >
            <option value="all">All posts</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          {isLoading ? (
            <p className="p-5 text-sm text-[#A7A7A7]">Loading posts...</p>
          ) : filteredPosts.length ? (
            <div className="divide-y divide-white/10">
              {filteredPosts.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => handleSelectPost(post)}
                  className={`grid w-full gap-3 px-5 py-4 text-left transition hover:bg-white/[0.04] md:grid-cols-[1fr_auto] ${
                    selectedPost?.id === post.id ? "bg-white/[0.05]" : ""
                  }`}
                >
                  <div>
                    <p className="font-semibold text-white">{post.title}</p>
                    <p className="mt-1 text-sm text-[#A7A7A7]">
                      /blog/{post.slug}
                    </p>
                  </div>
                  <StatusBadge status={post.status} />
                </button>
              ))}
            </div>
          ) : (
            <AdminEmptyState
              title="No blog posts found"
              description="Create a new article or adjust the current filters to see existing posts."
            />
          )}
        </div>
      </section>

      <BlogEditor
        formState={formState}
        onUploadedPath={(path) =>
          setFormState((current) => ({ ...current, cover_image: path }))
        }
        isSaving={isSaving}
        message={message}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

function BlogEditor({
  formState,
  isSaving,
  message,
  onChange,
  onUploadedPath,
  onSubmit,
}: {
  formState: BlogFormState;
  isSaving: boolean;
  message: string;
  onChange: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => void;
  onUploadedPath: (path: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-white/10 bg-[#111111] p-6"
    >
      <h2 className="text-xl font-semibold text-white">
        {formState.id ? "Edit Blog Post" : "New Blog Post"}
      </h2>
      <p className="mt-2 text-sm text-[#A7A7A7]">
        Published posts receive a publish timestamp automatically if left empty.
      </p>

      <div className="mt-6 grid gap-5">
        <AdminInput label="Title" name="title" value={formState.title} onChange={onChange} required />
        <AdminInput label="Slug" name="slug" value={formState.slug} onChange={onChange} required />
        <AdminTextarea label="Excerpt" name="excerpt" value={formState.excerpt} onChange={onChange} required rows={3} />
        <AdminTextarea label="Content" name="content" value={formState.content} onChange={onChange} required rows={10} />
        <AdminInput label="Cover Image Path" name="cover_image" value={formState.cover_image} onChange={onChange} />
        <AdminFileUploadField
          bucket="blog-images"
          folder={formState.slug || "blog"}
          label="Upload Cover Image"
          onUploaded={onUploadedPath}
        />
        <AdminInput label="Author" name="author" value={formState.author} onChange={onChange} />
        <label className="block text-sm font-medium text-[#DCDCDC]">
          Status
          <select
            name="status"
            value={formState.status}
            onChange={onChange}
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00D4FF]"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </label>
        <AdminInput label="Published At" name="published_at" value={formState.published_at} onChange={onChange} placeholder="Auto-filled when published" />
        <AdminInput label="Keywords" name="keywordsText" value={formState.keywordsText} onChange={onChange} placeholder="comma, separated, keywords" />
        <AdminInput label="SEO Title" name="seo_title" value={formState.seo_title} onChange={onChange} />
        <AdminTextarea label="SEO Description" name="seo_description" value={formState.seo_description} onChange={onChange} rows={3} />
      </div>

      {message ? <p className="mt-5 text-sm text-[#A7A7A7]">{message}</p> : null}

      <button
        type="submit"
        disabled={isSaving}
        className="mt-6 w-full rounded-full bg-[#00D4FF] px-5 py-3 text-sm font-semibold text-[#050505] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSaving ? "Saving..." : formState.id ? "Save Post" : "Create Post"}
      </button>
    </form>
  );
}

function AdminInput({
  label,
  ...props
}: { label: string } & React.ComponentPropsWithoutRef<"input">) {
  return (
    <label className="block text-sm font-medium text-[#DCDCDC]">
      {label}
      <input
        {...props}
        className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6F6F6F] focus:border-[#00D4FF]"
      />
    </label>
  );
}

function AdminTextarea({
  label,
  ...props
}: { label: string } & React.ComponentPropsWithoutRef<"textarea">) {
  return (
    <label className="block text-sm font-medium text-[#DCDCDC]">
      {label}
      <textarea
        {...props}
        className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6F6F6F] focus:border-[#00D4FF]"
      />
    </label>
  );
}

function postToFormState(post: BlogPostRecord): BlogFormState {
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    cover_image: post.cover_image ?? "",
    author: post.author ?? "",
    status: post.status,
    seo_title: post.seo_title ?? "",
    seo_description: post.seo_description ?? "",
    keywordsText: (post.keywords ?? []).join(", "),
    published_at: post.published_at ?? "",
  };
}

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
