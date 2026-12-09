import { APP_URL } from '@/lib/appUrl';
import { sections, getPosts, getTags, getTranslation } from '@/lib/posts';

export default function sitemap() {
  const abs = (p) => `${APP_URL}${p}`;
  const pages = ['/', '/companies', '/books', '/about', '/stories'].map((p) => ({ url: abs(p) }));
  pages.push(
    { url: abs('/travel'), alternates: { languages: { en: abs('/travel'), ru: abs('/ru/travel') } } },
    { url: abs('/ru/travel'), alternates: { languages: { en: abs('/travel'), ru: abs('/ru/travel') } } }
  );
  for (const key of Object.keys(sections)) {
    for (const post of getPosts(key)) {
      const t = getTranslation(post);
      const entry = { url: abs(post.url), lastModified: post.date || undefined };
      if (t) {
        const en = key === 'travel-ru' ? t.url : post.url;
        const ru = key === 'travel-ru' ? post.url : t.url;
        entry.alternates = { languages: { en: abs(en), ru: abs(ru) } };
      }
      pages.push(entry);
    }
    for (const tag of getTags(key)) pages.push({ url: abs(`${sections[key].base}/tag/${tag.slug}`) });
  }
  return pages;
}
