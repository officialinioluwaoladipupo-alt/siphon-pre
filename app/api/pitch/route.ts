import { NextResponse } from 'next/server';
import { pitchData } from '@/lib/pitch';

export async function GET() {
  return NextResponse.json(pitchData);
}
