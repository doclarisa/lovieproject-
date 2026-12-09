import Link from 'next/link';
import { companies, books, nameStory } from '@/data/site';
import { getTravelPosts } from '@/lib/blog';
import { CompanyCard, BookCard, PostCard } from '@/components/Cards';
import { BlogCard } from '@/components/Blog';
import { getPosts } from '@/lib/posts';

export const revalidate = 3600;

export default async function HomePage() {
  const latest = [...getPosts('travel'), ...getPosts('stories')]
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, 3);
  const posts = latest.length ? [] : (await getTravelPosts(3)).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">Businesses · Books · Travels</p>
          <h1>
            It is never too late <em>to begin.</em>
          </h1>
          <p className="lead">{nameStory.short}</p>
          <div className="hero-actions">
            <Link href="/companies" className="btn">See my companies</Link>
            <Link href="/about" className="btn btn-ghost">Why “Lovie”?</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Companies</h2>
            <Link href="/companies">All companies →</Link>
          </div>
          <div className="grid grid-2">
            {companies.map((c) => <CompanyCard key={c.url} c={c} />)}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <div className="section-head">
            <h2>Books</h2>
            <Link href="/books">All books →</Link>
          </div>
          <div className="grid grid-3">
            {books.map((b) => <BookCard key={b.url} b={b} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Travel &amp; stories</h2>
            <span className="head-links">
              <Link href="/travel">Travel →</Link>
              <Link href="/stories">Life Stories →</Link>
            </span>
          </div>
          {latest.length > 0 ? (
            <div className="grid grid-3">
              {latest.map((p) => <BlogCard key={p.url} post={p} />)}
            </div>
          ) : posts.length > 0 ? (
            <div className="grid grid-3">
              {posts.map((p) => <PostCard key={p.url} p={p} />)}
            </div>
          ) : (
            <p className="lead muted">Stories from the road, coming to this page soon.</p>
          )}
        </div>
      </section>
    </>
  );
}
