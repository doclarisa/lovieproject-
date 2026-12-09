import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  sections,
  getPosts,
  getPost,
  getTranslation,
  getTags,
  getPostsByTag,
  getContents,
  formatDate,
} from '@/lib/posts';
import { blogCopy, ui, author, defaultCta, newsletter } from '@/data/blog';

const COVER_COLORS = { travel: '#1b7a7b', 'travel-ru': '#6b4c9a', stories: '#8B1A4A' };

// ---------- Metadata (titles, canonical URLs and hreflang) ----------

function sectionAlternates(key) {
  const s = sections[key];
  if (!s.translationSection) return { canonical: s.base };
  const en = s.lang === 'en' ? s.base : sections[s.translationSection].base;
  const ru = s.lang === 'ru' ? s.base : sections[s.translationSection].base;
  return { canonical: s.base, languages: { en, ru, 'x-default': en } };
}

export function indexMetadata(key) {
  const c = blogCopy[key];
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: sectionAlternates(key),
    openGraph: { title: c.metaTitle, description: c.metaDescription, locale: sections[key].lang === 'ru' ? 'ru_RU' : 'en_US' },
  };
}

export function postMetadata(key, slug) {
  const post = getPost(key, slug);
  if (!post) return {};
  const t = getTranslation(post);
  const alternates = { canonical: post.url };
  if (t) {
    const en = post.section === 'travel-ru' ? t.url : post.url;
    const ru = post.section === 'travel-ru' ? post.url : t.url;
    alternates.languages = { en, ru, 'x-default': en };
  }
  return {
    title: post.title,
    description: post.excerpt,
    alternates,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date || undefined,
      locale: sections[key].lang === 'ru' ? 'ru_RU' : 'en_US',
      images: post.cover ? [post.cover] : undefined,
    },
  };
}

export function tagMetadata(key, tagSlug) {
  const { tag } = getPostsByTag(key, tagSlug);
  if (!tag) return {};
  const lang = sections[key].lang;
  return {
    title: `${ui[lang].taggedTitle(tag.label)} · ${blogCopy[key].metaTitle}`,
    alternates: { canonical: `${sections[key].base}/tag/${tagSlug}` },
  };
}

export const postParams = (key) => getPosts(key).map((p) => ({ slug: p.slug }));
export const tagParams = (key) => getTags(key).map((t) => ({ tag: t.slug }));

// ---------- Small pieces ----------

function Cover({ post, large = false }) {
  if (post.cover) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={large ? 'article-cover' : undefined} src={post.cover} alt="" loading={large ? 'eager' : 'lazy'} />;
  }
  const label = post.country || post.themes[0] || '';
  return (
    <div
      className={`cover ${large ? 'article-cover' : ''}`}
      style={{ '--cover': post.coverColor || COVER_COLORS[post.section] }}
      aria-hidden="true"
    >
      {post.city && <span className="cover-note">{post.city}</span>}
      <span className="cover-title">{label}</span>
    </div>
  );
}

export function BlogCard({ post }) {
  const lang = sections[post.section].lang;
  return (
    <Link className="card post" href={post.url}>
      <Cover post={post} />
      <div className="post-body">
        <span className="eyebrow">
          {formatDate(post.date, lang)}
          {post.sample && (lang === 'ru' ? ' · Пример' : ' · Sample')}
        </span>
        <h3>{post.title}</h3>
        {post.excerpt && <p>{post.excerpt}</p>}
      </div>
    </Link>
  );
}

function TagList({ sectionKey, tags }) {
  const base = sections[sectionKey].base;
  return (
    <ul className="tag-list">
      {tags.map((t) => (
        <li key={t.slug}>
          <Link className={`tag tag-${t.kind}`} href={`${base}/tag/${t.slug}`}>
            {t.label}
            {t.count ? <span className="tag-count">{t.count}</span> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function LangSwitch({ href, label, lang }) {
  if (!href || !label) return null;
  return (
    <Link className="lang-switch" href={href} hrefLang={lang} lang={lang}>
      <span aria-hidden="true">{lang === 'ru' ? 'RU' : 'EN'}</span> {label} →
    </Link>
  );
}

function Contents({ sectionKey }) {
  const groups = getContents(sectionKey);
  const lang = sections[sectionKey].lang;
  if (!groups.length) return null;
  return (
    <section className="section section-tint" id="contents">
      <div className="wrap">
        <h2>{blogCopy[sectionKey].contentsTitle}</h2>
        <div className="contents">
          {groups.map((g) => (
            <div key={g.label} className="contents-group">
              <h3>
                <Link href={`${sections[sectionKey].base}/tag/${g.slug}`}>{g.label}</Link>
              </h3>
              <ol>
                {g.posts.map((p) => (
                  <li key={p.slug}>
                    <Link href={p.url}>{p.title}</Link>
                    <span className="muted">
                      {sections[sectionKey].groupBy === 'country' && p.city ? `${p.city} · ` : ''}
                      {formatDate(p.date, lang)}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Pages ----------

export function BlogIndex({ sectionKey, children }) {
  const s = sections[sectionKey];
  const c = blogCopy[sectionKey];
  const t = ui[s.lang];
  const posts = getPosts(sectionKey);
  const tags = getTags(sectionKey);
  const other = s.translationSection && sections[s.translationSection];

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="head-row">
            <p className="eyebrow">{c.eyebrow}</p>
            {other && <LangSwitch href={other.base} label={c.switchLabel} lang={other.lang} />}
          </div>
          <h1>{c.title}</h1>
          <p className="lead">{c.lead}</p>
          {tags.length > 0 && (
            <nav aria-label={t.allTopics} className="tag-nav">
              <TagList sectionKey={sectionKey} tags={tags} />
            </nav>
          )}
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {posts.length > 0 ? (
            <>
              <h2 className="sr-only">{t.latest}</h2>
              <div className="grid grid-3">
                {posts.map((p) => <BlogCard key={p.slug} post={p} />)}
              </div>
            </>
          ) : (
            <p className="lead muted">{c.empty}</p>
          )}
        </div>
      </section>
      <Contents sectionKey={sectionKey} />
      {children}
    </>
  );
}

export function TagPage({ sectionKey, tagSlug }) {
  const s = sections[sectionKey];
  const t = ui[s.lang];
  const { tag, posts } = getPostsByTag(sectionKey, tagSlug);
  if (!tag) notFound();
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Link className="back-link" href={s.base}>{t.backTo(blogCopy[sectionKey].eyebrow)}</Link>
          <p className="eyebrow">{blogCopy[sectionKey].eyebrow}</p>
          <h1>{tag.label}</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="grid grid-3">
            {posts.map((p) => <BlogCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}

function AuthorBox() {
  return (
    <aside className="author-box" aria-label="About the author">
      <div className="author-mark" aria-hidden="true">L</div>
      <div>
        <p className="eyebrow">Written by</p>
        <h3>{author.name}</h3>
        <p>{author.bio}</p>
        <Link href={author.link.href}>{author.link.label} →</Link>
      </div>
    </aside>
  );
}

function CtaBox({ cta }) {
  const c = { ...defaultCta, ...(cta || {}) };
  const external = /^https?:\/\//.test(c.url);
  return (
    <aside className="cta-box">
      <p>{c.text}</p>
      {external ? (
        <a className="btn" href={c.url} target="_blank" rel="noopener noreferrer">{c.label}</a>
      ) : (
        <Link className="btn" href={c.url}>{c.label}</Link>
      )}
    </aside>
  );
}

function NewsletterBox() {
  // Until a newsletter address is set, the box only shows on previews so the layout can be reviewed.
  const preview = process.env.VERCEL_ENV !== 'production';
  if (!newsletter.url && !preview) return null;
  return (
    <aside className="newsletter-box" id="newsletter">
      <h3>{newsletter.title}</h3>
      <p>{newsletter.text}</p>
      {newsletter.url ? (
        <a className="btn" href={newsletter.url} target="_blank" rel="noopener noreferrer">{newsletter.button}</a>
      ) : (
        <span className="btn btn-disabled" aria-disabled="true">Signup link not set yet</span>
      )}
    </aside>
  );
}

export function BlogPost({ sectionKey, slug }) {
  const s = sections[sectionKey];
  const t = ui[s.lang];
  const post = getPost(sectionKey, slug);
  if (!post) notFound();
  const translation = getTranslation(post);
  const other = s.translationSection && sections[s.translationSection];
  const more = getPosts(sectionKey).filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <article className="article">
        <header className="wrap narrow article-head">
          <div className="head-row">
            <Link className="back-link" href={s.base}>{t.backTo(blogCopy[sectionKey].eyebrow)}</Link>
            {translation && <LangSwitch href={translation.url} label={blogCopy[sectionKey].switchLabel} lang={other.lang} />}
          </div>
          {post.sample && <p className="sample-note">{t.sample}</p>}
          <p className="eyebrow">
            {formatDate(post.date, s.lang)} · {t.minRead(post.minutes)}
          </p>
          <h1>{post.title}</h1>
          {post.excerpt && <p className="lead">{post.excerpt}</p>}
        </header>
        <div className="wrap narrow">
          {!post.coverInBody && <Cover post={post} large />}
          <div className="prose article-body" dangerouslySetInnerHTML={{ __html: post.html }} />
          {post.tags.length > 0 && (
            <div className="article-tags">
              <span className="muted">{t.tagged}:</span>
              <TagList sectionKey={sectionKey} tags={post.tags} />
            </div>
          )}
          {sectionKey === 'stories' && (
            <>
              <CtaBox cta={post.cta} />
              <AuthorBox />
              <NewsletterBox />
            </>
          )}
        </div>
      </article>
      {more.length > 0 && (
        <section className="section section-tint">
          <div className="wrap">
            <h2 className="section-title">{t.morePosts}</h2>
            <div className="grid grid-3">
              {more.map((p) => <BlogCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
