import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');

  if (!lat || !lng) {
    return NextResponse.json({ error: 'Missing lat/lng' }, { status: 400 });
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey || apiKey === 'demo') {
    return NextResponse.json({
      tempC: 29,
      condition: 'Partly Cloudy',
      humidityPercent: 65,
      windKm: 14,
      rainForecastMm: 0,
      icon: '02d',
    });
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&appid=${apiKey}`,
      { next: { revalidate: 600 } }
    );

    if (!res.ok) {
      throw new Error(`OpenWeather responded ${res.status}`);
    }

    const data = await res.json();
    return NextResponse.json({
      tempC: Math.round(data.main.temp),
      feelsLikeC: Math.round(data.main.feels_like),
      condition: data.weather[0]?.main || 'Clear',
      description: data.weather[0]?.description || '',
      humidityPercent: data.main.humidity,
      windKm: Math.round(data.wind.speed * 3.6),
      rainForecastMm: data.rain ? data.rain['1h'] || 0 : 0,
      icon: data.weather[0]?.icon || '01d',
      cityName: data.name || '',
    }, { status: 200 });
  } catch (err) {
    console.error('Weather API error:', err);
    return NextResponse.json({
      tempC: 29,
      condition: 'Partly Cloudy',
      humidityPercent: 65,
      windKm: 14,
      rainForecastMm: 0,
      icon: '02d',
    });
  }
}
