import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

// Three blogs share one engine. Each blog is a folder of Markdown files in /content.
export const sections = {
  travel: {
    key: 'travel',
    lang: 'en',
    base: '/travel',
    dir: 'travel',
    groupBy: 'country',
    translationSection: 'travel-ru',
  },
  'travel-ru': {
    key: 'travel-ru',
    lang: 'ru',
    base: '/ru/travel',
    dir: 'travel-ru',
    groupBy: 'country',
    translationSection: 'travel',
  },
  stories: {
    key: 'stories',
    lang: 'en',
    base: '/stories',
    dir: 'stories',
    groupBy: 'theme',
    translationSection: null,
  },
};

const CONTENT_DIR = path.join(process.cwd(), 'content');

// Sample posts show on previews and locally, never on the live site.
const SHOW_SAMPLES = process.env.VERCEL_ENV !== 'production';

const TRANSLIT = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y',
  к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f',
  х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .split('')
    .map((ch) => (ch in TRANSLIT ? TRANSLIT[ch] : ch))
    .join('')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function toList(v) {
  if (!v) return [];
  return (Array.isArray(v) ? v : String(v).split(',')).map((s) => String(s).trim()).filter(Boolean);
}

function readSection(key) {
  const section = sections[key];
  const dir = path.join(CONTENT_DIR, section.dir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const { data, content } = matter(raw);
      const slug = data.slug || file.replace(/\.md$/, '');
      const words = content.split(/\s+/).filter(Boolean).length;
      const country = data.country ? String(data.country).trim() : null;
      const city = data.city ? String(data.city).trim() : null;
      const themes = toList(data.themes);
      const tags = [
        country && { label: country, slug: slugify(country), kind: 'country' },
        city && { label: city, slug: slugify(city), kind: 'city' },
        ...themes.map((t) => ({ label: t, slug: slugify(t), kind: 'theme' })),
      ].filter(Boolean);
      return {
        section: key,
        slug,
        url: `${section.base}/${slug}`,
        title: data.title || slug,
        date: data.date ? new Date(data.date).toISOString() : null,
        excerpt: data.excerpt || '',
        cover: data.cover || null,
        coverColor: data.coverColor || null,
        country,
        city,
        themes,
        tags,
        translation: data.translation || null,
        cta: data.cta || null,
        sample: Boolean(data.sample),
        draft: Boolean(data.draft),
        minutes: Math.max(1, Math.round(words / 200)),
        content,
      };
    })
    .filter((p) => !p.draft && (SHOW_SAMPLES || !p.sample))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}

export function getPosts(key) {
  return readSection(key);
}

export function getPost(key, slug) {
  const post = readSection(key).find((p) => p.slug === slug);
  if (!post) return null;
  const html = marked.parse(post.content);
  // Imported posts often open with their cover photo; don't show it twice.
  const coverInBody = Boolean(post.cover && html.includes(post.cover));
  return { ...post, html, coverInBody };
}

// The linked post in the other language, if it exists.
export function getTranslation(post) {
  const other = sections[post.section].translationSection;
  if (!other) return null;
  const posts = readSection(other);
  return (
    (post.translation && posts.find((p) => p.slug === post.translation)) ||
    posts.find((p) => p.translation === post.slug) ||
    null
  );
}

export function getTags(key) {
  const map = new Map();
  for (const p of readSection(key)) {
    for (const t of p.tags) {
      const entry = map.get(t.slug) || { ...t, count: 0 };
      entry.count += 1;
      map.set(t.slug, entry);
    }
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

export function getPostsByTag(key, tagSlug) {
  const posts = readSection(key).filter((p) => p.tags.some((t) => t.slug === tagSlug));
  const tag = posts[0]?.tags.find((t) => t.slug === tagSlug) || null;
  return { tag, posts };
}

// The content list: travel is grouped by country (then city), stories by theme.
export function getContents(key) {
  const section = sections[key];
  const posts = readSection(key);
  const groups = new Map();
  const add = (label, post) => {
    const g = groups.get(label) || { label, slug: slugify(label), posts: [] };
    g.posts.push(post);
    groups.set(label, g);
  };
  for (const p of posts) {
    if (section.groupBy === 'country') add(p.country || (section.lang === 'ru' ? 'Разное' : 'Other'), p);
    else if (p.themes.length) p.themes.forEach((t) => add(t, p));
    else add('Other', p);
  }
  return [...groups.values()]
    .map((g) => ({
      ...g,
      posts: [...g.posts].sort((a, b) => (a.date || '').localeCompare(b.date || '')),
    }))
    .sort((a, b) => a.label.localeCompare(b.label, section.lang));
}

export function formatDate(iso, lang = 'en') {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
