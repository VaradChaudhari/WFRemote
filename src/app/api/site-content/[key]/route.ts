import { NextResponse } from 'next/server';
import { getManagedContent } from '@/lib/site-content-store';
import { defaultSitePagesContent, type SitePagesContent } from '@/lib/site-pages-content';

type SitePageKey = keyof SitePagesContent;

function isValidKey(key: string): key is SitePageKey {
  return key in defaultSitePagesContent;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params;
  if (!isValidKey(key)) {
    return NextResponse.json({ error: 'Invalid content key' }, { status: 400 });
  }

  const content = await getManagedContent(key, defaultSitePagesContent[key]);
  return NextResponse.json({ content });
}
