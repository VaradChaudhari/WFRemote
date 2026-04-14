import { getManagedContent } from '@/lib/site-content-store';
import { defaultSitePagesContent, type ExplorePageContent } from '@/lib/site-pages-content';

export async function getExplorePageContent(): Promise<ExplorePageContent> {
  return getManagedContent('explore', defaultSitePagesContent.explore);
}
