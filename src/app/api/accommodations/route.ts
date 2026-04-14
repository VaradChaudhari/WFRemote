import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Accommodation from '@/models/Accommodation';

export async function GET() {
  try {
    await dbConnect();
    const accommodations = await Accommodation.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ accommodations });
  } catch {
    return NextResponse.json({ accommodations: [] });
  }
}
