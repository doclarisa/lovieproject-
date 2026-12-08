import { site } from '@/data/site';
import { getTravelPosts } from '@/lib/blog';
import { PostCard } from '@/components/Cards';

export const metadata = {
  title: 'Travel',
  description: 'Travel stories and photos from the Lovie Project travel blog.',
};

export const revalidate = 3600;

export default async function TravelPage() {
  const posts = await getTravelPosts(12);

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Travel</p>
          <h1>Notes from the road</h1>
          <p className="lead">Places I have seen, people I have met, and what I learned along the way.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {posts.length > 0 ? (
            <div className="grid grid-3">
              {posts.map((p) => <PostCard key={p.url} p={p} />)}
            </div>
          ) : (
            <p className="lead muted">New travel stories are coming soon.</p>
          )}
          {site.blogUrl && (
            <p className="center">
              <a className="btn btn-ghost" href={site.blogUrl} target="_blank" rel="noopener noreferrer">
                Read the full blog →
              </a>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
