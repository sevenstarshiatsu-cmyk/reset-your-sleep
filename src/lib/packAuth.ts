/**
 * Access to the paid area (the Full Pack).
 *
 * A buyer asks for a sign-in link with the email they bought with. If Kit says
 * that address carries the buyer tag, the link is emailed. Opening it sets a
 * signed cookie that lasts about ninety days. The cookie holds an expiry time
 * and nothing else: no email, no name, nothing the reader types.
 *
 * Everything here uses Web Crypto, so it runs in middleware as well as in
 * route handlers.
 */
export const SESSION_COOKIE = 'rys_pack';
export const SESSION_DAYS = 90;
export const LINK_MINUTES = 30;

export type PackMode = 'open' | 'gated' | 'closed';
type Env = Record<string, string | undefined>;

/**
 * open:   no secret set and not production. Previews stay viewable for review.
 * gated:  a secret is set. A valid session (or the unlisted key) is required.
 * closed: production without a secret. Nothing in the pack is served.
 */
export function packMode(env: Env): PackMode {
  if (env.PACK_SESSION_SECRET) return 'gated';
  return env.VERCEL_ENV === 'production' ? 'closed' : 'open';
}

/** Email sign-in needs Kit (to check the purchase) and Resend (to send the link). */
export const emailSignInReady = (env: Env) => Boolean(env.PACK_SESSION_SECRET && env.KIT_API_KEY && env.RESEND_API_KEY);

const enc = new TextEncoder();
const dec = new TextDecoder();

function toB64u(bytes: Uint8Array): string {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function fromB64u(s: string): Uint8Array {
  const pad = s.length % 4 ? '='.repeat(4 - (s.length % 4)) : '';
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/') + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
const key = (secret: string) =>
  crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);

export type TokenKind = 'link' | 'session';
type Payload = { k: TokenKind; exp: number };

/** A signed token of one kind, valid for a number of seconds from `now`. */
export async function signToken(kind: TokenKind, seconds: number, secret: string, now = Date.now()): Promise<string> {
  const body = toB64u(enc.encode(JSON.stringify({ k: kind, exp: Math.floor(now / 1000) + seconds } satisfies Payload)));
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', await key(secret), enc.encode(body)));
  return `${body}.${toB64u(sig)}`;
}

/** True only for an untampered, unexpired token of the kind asked for. */
export async function verifyToken(token: string | undefined | null, kind: TokenKind, secret: string, now = Date.now()): Promise<boolean> {
  if (!token) return false;
  const [body, sig, extra] = token.split('.');
  if (!body || !sig || extra !== undefined) return false;
  try {
    const ok = await crypto.subtle.verify('HMAC', await key(secret), fromB64u(sig), enc.encode(body));
    if (!ok) return false;
    const p = JSON.parse(dec.decode(fromB64u(body))) as Payload;
    return p.k === kind && typeof p.exp === 'number' && p.exp * 1000 > now;
  } catch {
    return false;
  }
}

/** Compares two strings without leaking where they differ. */
export async function sameSecret(a: string, b: string): Promise<boolean> {
  const [x, y] = await Promise.all([a, b].map((v) => crypto.subtle.digest('SHA-256', enc.encode(v))));
  const p = new Uint8Array(x);
  const q = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < p.length; i++) diff |= p[i] ^ q[i];
  return diff === 0;
}

export const sessionCookie = (value: string) => ({
  name: SESSION_COOKIE,
  value,
  httpOnly: true,
  secure: true,
  sameSite: 'lax' as const,
  path: '/',
  maxAge: SESSION_DAYS * 24 * 60 * 60,
});

/** Only ever send a reader back to a page inside the pack. */
export const safeNext = (next: string | null | undefined) => (next && /^\/pack(\/[a-z0-9-]*)*$/.test(next) ? next : '/pack');
