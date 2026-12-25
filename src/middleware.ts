import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE, SESSION_DAYS, packMode, sameSecret, sessionCookie, signToken, verifyToken } from '@/lib/packAuth';
import { ownerCookie } from '@/lib/owner';

// The paid area. Everything under /pack passes through here, including its
// downloads, so nothing in it is served without a session.
export const config = { matcher: ['/pack', '/pack/:path*'] };

export async function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  if (pathname === '/pack/sign-in') return NextResponse.next();

  const mode = packMode(process.env);
  if (mode === 'open') return NextResponse.next();

  const secret = process.env.PACK_SESSION_SECRET;
  if (mode === 'gated' && secret) {
    if (await verifyToken(req.cookies.get(SESSION_COOKIE)?.value, 'session', secret)) return NextResponse.next();

    // The unlisted link Kit sends buyers to: /pack?key=... It becomes a
    // session, and the key is dropped from the address straight away.
    const given = searchParams.get('key');
    const expected = process.env.PACK_ACCESS_KEY;
    if (given && expected && (await sameSecret(given, expected))) {
      const clean = req.nextUrl.clone();
      clean.searchParams.delete('key');
      const res = NextResponse.redirect(clean);
      res.cookies.set(sessionCookie(await signToken('session', SESSION_DAYS * 86400, secret)));
      res.cookies.set(ownerCookie(true));
      return res;
    }
  }

  const to = req.nextUrl.clone();
  to.pathname = '/pack/sign-in';
  to.search = pathname === '/pack' ? '' : `?next=${encodeURIComponent(pathname)}`;
  return NextResponse.redirect(to);
}
