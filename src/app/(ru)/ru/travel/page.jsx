import { BlogIndex, indexMetadata } from '@/components/Blog';

export const metadata = indexMetadata('travel-ru');

export default function RuTravelPage() {
  return <BlogIndex sectionKey="travel-ru" />;
}
