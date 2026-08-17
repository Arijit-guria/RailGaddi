import { NextRequest, NextResponse } from 'next/server';
import { searchTrains } from '@/lib/railradar';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') || '';

  try {
    const results = await searchTrains(q);
    return NextResponse.json({ results }, {
      status: 200,
      headers: { 'Cache-Control': 's-maxage=60, stale-while-revalidate=120' },
    });
  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json({ results: [] }, { status: 200 });
  }
}
