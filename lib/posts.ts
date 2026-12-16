import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  updated?: string;
  image?: string;
};

export type TocItem = { id: string; text: string; level: 2 | 3 };
export type Post = PostMeta & { html: string; toc: TocItem[] };

function toDateString(value: unknown, field: string, file: string): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  throw new Error(
    `فایل ${file}: مقدار «${field}» باید تاریخ به شکل 2026-12-05 باشد.`,
  );
}

function requireText(value: unknown, field: string, file: string): string {
  if (typeof value === "string" && value.trim()) return value.trim();
  throw new Error(
    `فایل ${file}: بخش «${field}» در بالای فایل خالی یا ناموجود است.`,
  );
}

function readPostFile(fileName: string): {
  meta: PostMeta;
  content: string;
  draft: boolean;
} {
  const slug = fileName.replace(/\.md$/, "");
  if (!SLUG_RE.test(slug)) {
    throw new Error(
      `اسم فایل «${fileName}» معتبر نیست. فقط حروف کوچک انگلیسی، عدد و خط تیره (مثل my-first-post.md) مجاز است.`,
    );
  }
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), "utf8");
  const { data, content } = matter(raw);
  const meta: PostMeta = {
    slug,
    title: requireText(data.title, "title", fileName),
    description: requireText(data.description, "description", fileName),
    date: toDateString(data.date, "date", fileName),
  };
  if (data.updated)
    meta.updated = toDateString(data.updated, "updated", fileName);
  if (typeof data.image === "string" && data.image) meta.image = data.image;
  return { meta, content, draft: data.draft === true };
}

function listFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"));
}

export function getAllPosts(): PostMeta[] {
  return listFiles()
    .map(readPostFile)
    .filter((p) => !p.draft)
    .map((p) => p.meta)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}
function extractToc(html: string): TocItem[] {
  const items: TocItem[] = [];
  const re = /<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    const text = m[3]
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;|&#39;/g, "'")
      .trim();
    items.push({ id: m[2], text, level: m[1] === "2" ? 2 : 3 });
  }
  return items;
}

export async function getPost(slug: string): Promise<Post | null> {
  const fileName = `${slug}.md`;
  if (!listFiles().includes(fileName)) return null;
  const { meta, content, draft } = readPostFile(fileName);
  if (draft) return null;
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeStringify)
    .process(content);
  const html = String(file);
  return { ...meta, html, toc: extractToc(html) };
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function getAdjacentPosts(slug: string): {
  newer: PostMeta | null;
  older: PostMeta | null;
} {
  const posts = getAllPosts(); // از جدید به قدیم مرتب شده
  const i = posts.findIndex((p) => p.slug === slug);
  if (i === -1) return { newer: null, older: null };
  return {
    newer: i > 0 ? posts[i - 1] : null,
    older: i < posts.length - 1 ? posts[i + 1] : null,
  };
}
