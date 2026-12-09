import { TagPage, tagMetadata, tagParams } from '@/components/Blog';

export const dynamicParams = false;
export const generateStaticParams = () => tagParams('travel');

export async function generateMetadata({ params }) {
  const { tag } = await params;
  return tagMetadata('travel', tag);
}

export default async function Page({ params }) {
  const { tag } = await params;
  return <TagPage sectionKey="travel" tagSlug={tag} />;
}
