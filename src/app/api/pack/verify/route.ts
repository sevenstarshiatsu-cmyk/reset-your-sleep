import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_DAYS, safeNext, sessionCookie, signToken, verifyToken } from '@/lib/packAuth';
import { ownerCookie } from '@/lib/owner';

export const dynamic = 'force-dynamic';

/** The emailed link lands here. A good link becomes a ninety-day session. */
export async function GET(req: NextRequest) {
  const secret = process.env.PACK_SESSION_SECRET;
  const to = req.nextUrl.clone();
  to.search = '';
  if (!secret || !(await verifyToken(req.nextUrl.searchParams.get('t'), 'link', secret))) {
    to.pathname = '/pack/sign-in';
    to.search = '?expired=1';
    return NextResponse.redirect(to);
  }
  to.pathname = safeNext(req.nextUrl.searchParams.get('next'));
  const res = NextResponse.redirect(to);
  res.cookies.set(sessionCookie(await signToken('session', SESSION_DAYS * 86400, secret)));
  res.cookies.set(ownerCookie(true));
  return res;
}
