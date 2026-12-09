import { BlogPost, postMetadata, postParams } from '@/components/Blog';

export const dynamicParams = false;
export const generateStaticParams = () => postParams('stories');

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return postMetadata('stories', slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <BlogPost sectionKey="stories" slug={slug} />;
}
