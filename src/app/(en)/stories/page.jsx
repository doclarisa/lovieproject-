import { BlogIndex, indexMetadata } from '@/components/Blog';

export const metadata = indexMetadata('stories');

export default function StoriesPage() {
  return <BlogIndex sectionKey="stories" />;
}
