import { BlogPost, postMetadata, postParams } from '@/components/Blog';

export const dynamicParams = false;
export const generateStaticParams = () => postParams('travel-ru');

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return postMetadata('travel-ru', slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <BlogPost sectionKey="travel-ru" slug={slug} />;
}
