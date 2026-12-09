import { BlogPost, postMetadata, postParams } from '@/components/Blog';

export const dynamicParams = false;
export const generateStaticParams = () => postParams('travel');

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return postMetadata('travel', slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <BlogPost sectionKey="travel" slug={slug} />;
}
