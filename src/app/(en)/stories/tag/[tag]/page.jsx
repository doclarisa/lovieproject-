import { TagPage, tagMetadata, tagParams } from '@/components/Blog';

export const dynamicParams = false;
export const generateStaticParams = () => tagParams('stories');

export async function generateMetadata({ params }) {
  const { tag } = await params;
  return tagMetadata('stories', tag);
}

export default async function Page({ params }) {
  const { tag } = await params;
  return <TagPage sectionKey="stories" tagSlug={tag} />;
}
