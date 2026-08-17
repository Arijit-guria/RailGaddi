import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const locationsParam = searchParams.get('locations');

  if (!locationsParam) {
    return NextResponse.json({ error: 'Missing locations parameter' }, { status: 400 });
  }

  try {
    // Use open-elevation.com — free, no key needed, returns JSON
    const res = await fetch(
      `https://api.open-elevation.com/api/v1/lookup?locations=${encodeURIComponent(locationsParam)}`,
      { next: { revalidate: 86400 } } // 24h cache for elevation data
    );

    if (!res.ok) throw new Error(`Open-Elevation responded ${res.status}`);

    const data = await res.json();
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    console.error('Elevation API error:', err);
    // Return empty so client falls back to stored elevation data
    return NextResponse.json({ results: [] }, { status: 200 });
  }
}
