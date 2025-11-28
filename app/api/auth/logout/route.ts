import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// Mark as dynamic to prevent static analysis during build
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete('admin_token');
  
  return NextResponse.json({ success: true, message: 'Logged out successfully' });
}

