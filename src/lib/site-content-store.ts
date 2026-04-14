import dbConnect from '@/lib/mongodb';
import SiteContent from '@/models/SiteContent';
import { deepMergeContent } from '@/lib/home-content';

export async function getManagedContent<T>(key: string, defaultContent: T): Promise<T> {
  try {
    await dbConnect();
    const doc = await SiteContent.findOne({ key }).lean<{ data?: Partial<T> }>();
    return deepMergeContent(defaultContent, doc?.data);
  } catch {
    return defaultContent;
  }
}

export async function saveManagedContent<T>(key: string, content: T) {
  await dbConnect();
  await SiteContent.findOneAndUpdate(
    { key },
    { key, data: content },
    { upsert: true, new: true }
  );
}
