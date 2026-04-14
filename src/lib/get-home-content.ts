import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import { getManagedContent } from '@/lib/site-content-store';

export async function getHomeContent(): Promise<HomeContent> {
  return getManagedContent('home', defaultHomeContent);
}
