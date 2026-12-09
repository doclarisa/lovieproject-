import { TagPage, tagMetadata, tagParams } from '@/components/Blog';

export const dynamicParams = false;
export const generateStaticParams = () => tagParams('travel-ru');

export async function generateMetadata({ params }) {
  const { tag } = await params;
  return tagMetadata('travel-ru', tag);
}

export default async function Page({ params }) {
  const { tag } = await params;
  return <TagPage sectionKey="travel-ru" tagSlug={tag} />;
}
