import { NextRequest, NextResponse } from 'next/server';
import { getLiveTrainStatus } from '@/lib/railradar';

export async function GET(
  request: NextRequest,
  { params }: { params: { number: string } }
) {
  const trainNumber = params.number;

  if (!trainNumber || !/^\d{3,6}$/.test(trainNumber.trim())) {
    return NextResponse.json(
      { error: 'Invalid train number. Must be 3-6 digits.' },
      { status: 400 }
    );
  }

  try {
    const data = await getLiveTrainStatus(trainNumber.trim());
    return NextResponse.json(data, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    console.error('Live train API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch train status' },
      { status: 500 }
    );
  }
}
