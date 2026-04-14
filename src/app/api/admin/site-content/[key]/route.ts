import { NextRequest, NextResponse } from 'next/server';
import { requireSession } from '@/lib/auth';
import { getManagedContent, saveManagedContent } from '@/lib/site-content-store';
import { defaultSitePagesContent, type SitePagesContent } from '@/lib/site-pages-content';

type SitePageKey = keyof SitePagesContent;

function isValidKey(key: string): key is SitePageKey {
  return key in defaultSitePagesContent;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  try {
    requireSession(request, ['admin', 'super-admin']);
    const { key } = await params;
    if (!isValidKey(key)) {
      return NextResponse.json({ error: 'Invalid content key' }, { status: 400 });
    }

    const content = await getManagedContent(key, defaultSitePagesContent[key]);
    return NextResponse.json({ content });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  try {
    requireSession(request, ['admin', 'super-admin']);
    const { key } = await params;
    if (!isValidKey(key)) {
      return NextResponse.json({ error: 'Invalid content key' }, { status: 400 });
    }

    const { content } = await request.json();
    await saveManagedContent(key, content);
    const savedContent = await getManagedContent(key, defaultSitePagesContent[key]);
    return NextResponse.json({ message: 'Content updated', content: savedContent });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
