import { NextResponse } from 'next/server';
import { designSystemData } from '@/lib/designSystem';

export async function GET() {
  return NextResponse.json(designSystemData);
}
