import { site } from '@/data/site';

// Reads the latest posts from the public Blogger JSON feed.
// Returns [] when no blog address is configured or the feed can't be reached.
export async function getTravelPosts(limit = 6) {
  if (!site.blogUrl) return [];
  const base = site.blogUrl.replace(/\/+$/, '');
  try {
    const res = await fetch(
      `${base}/feeds/posts/default?alt=json&max-results=${limit}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return (data.feed?.entry || []).map((e) => {
      const html = e.content?.$t || e.summary?.$t || '';
      const img =
        e.media$thumbnail?.url?.replace(/\/s\d+(-c)?\//, '/w800/') ||
        html.match(/<img[^>]+src="([^"]+)"/)?.[1] ||
        null;
      const text = html
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      return {
        title: e.title?.$t || 'Untitled',
        url: e.link?.find((l) => l.rel === 'alternate')?.href || base,
        date: e.published?.$t,
        excerpt: text.length > 180 ? text.slice(0, 177).trimEnd() + '…' : text,
        image: img,
      };
    });
  } catch {
    return [];
  }
}
