import { site } from '@/data/site';
import { getTravelPosts } from '@/lib/blog';
import { PostCard } from '@/components/Cards';
import { BlogIndex, indexMetadata } from '@/components/Blog';

export const metadata = indexMetadata('travel');

export const revalidate = 3600;

export default async function TravelPage() {
  // Earlier stories from the Shoes in the Bag blog on Blogger.
  const archive = await getTravelPosts(6);

  return (
    <BlogIndex sectionKey="travel">
      {archive.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>From the Shoes in the Bag archive</h2>
            </div>
            <div className="grid grid-3">
              {archive.map((p) => <PostCard key={p.url} p={p} />)}
            </div>
            <p className="center">
              <a className="btn btn-ghost" href={site.blogUrl} target="_blank" rel="noopener noreferrer">
                Read the full archive →
              </a>
            </p>
          </div>
        </section>
      )}
    </BlogIndex>
  );
}
