import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  updated?: string;
};

export type Post = PostMeta & { html: string };

function toDateString(value: unknown, field: string, file: string): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  throw new Error(
    `فایل ${file}: مقدار «${field}» باید تاریخ به شکل 2026-12-05 باشد.`
  );
}

function requireText(value: unknown, field: string, file: string): string {
  if (typeof value === 'string' && value.trim()) return value.trim();
  throw new Error(`فایل ${file}: بخش «${field}» در بالای فایل خالی یا ناموجود است.`);
}

function readPostFile(fileName: string): { meta: PostMeta; content: string; draft: boolean } {
  const slug = fileName.replace(/\.md$/, '');
  if (!SLUG_RE.test(slug)) {
    throw new Error(
      `اسم فایل «${fileName}» معتبر نیست. فقط حروف کوچک انگلیسی، عدد و خط تیره (مثل my-first-post.md) مجاز است.`
    );
  }
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), 'utf8');
  const { data, content } = matter(raw);
  const meta: PostMeta = {
    slug,
    title: requireText(data.title, 'title', fileName),
    description: requireText(data.description, 'description', fileName),
    date: toDateString(data.date, 'date', fileName),
  };
  if (data.updated) meta.updated = toDateString(data.updated, 'updated', fileName);
  return { meta, content, draft: data.draft === true };
}

function listFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_'));
}

export function getAllPosts(): PostMeta[] {
  return listFiles()
    .map(readPostFile)
    .filter((p) => !p.draft)
    .map((p) => p.meta)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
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
  return { ...meta, html: String(file) };
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('fa-IR', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}
