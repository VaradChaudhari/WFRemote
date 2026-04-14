import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import SiteContent from '@/models/SiteContent';
import { defaultHomeContent, deepMergeContent, type HomeContent } from '@/lib/home-content';

export async function GET(request: NextRequest) {
  try {
    requireSession(request, ['admin', 'super-admin']);
    await dbConnect();
    const doc = await SiteContent.findOne({ key: 'home' }).lean<{ data?: Partial<HomeContent> }>();
    return NextResponse.json({
      content: deepMergeContent(defaultHomeContent, doc?.data),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function PUT(request: NextRequest) {
  try {
    requireSession(request, ['admin', 'super-admin']);
    await dbConnect();
    const { content } = await request.json();

    const mergedContent = deepMergeContent(defaultHomeContent, content);

    await SiteContent.findOneAndUpdate(
      { key: 'home' },
      { key: 'home', data: mergedContent },
      { upsert: true, new: true }
    );

    return NextResponse.json({ message: 'Home content updated', content: mergedContent });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
