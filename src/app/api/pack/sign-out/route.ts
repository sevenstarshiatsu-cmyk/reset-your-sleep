import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE } from '@/lib/packAuth';
import { ownerCookie } from '@/lib/owner';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const to = req.nextUrl.clone();
  to.pathname = '/';
  to.search = '';
  const res = NextResponse.redirect(to, 303);
  res.cookies.set({ name: SESSION_COOKIE, value: '', path: '/', maxAge: 0 });
  res.cookies.set(ownerCookie(false));
  return res;
}
