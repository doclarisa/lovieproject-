import { BlogIndex, indexMetadata } from '@/components/Blog';

export const metadata = indexMetadata('travel');

export default function TravelPage() {
  return <BlogIndex sectionKey="travel" />;
}
