import { NextResponse } from 'next/server';
import { LINK_MINUTES, emailSignInReady, safeNext, signToken } from '@/lib/packAuth';
import { CONTACT_EMAIL } from '@/content/links';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const KIT = 'https://api.kit.com/v4';

/** Does Kit hold this address with the buyer tag? The address is not kept. */
async function isBuyer(email: string, apiKey: string, tagName: string): Promise<boolean> {
  const headers = { 'X-Kit-Api-Key': apiKey, Accept: 'application/json' };
  const found = await fetch(`${KIT}/subscribers?status=all&email_address=${encodeURIComponent(email)}`, { headers, cache: 'no-store' });
  if (!found.ok) throw new Error(`Kit subscribers ${found.status}`);
  const id = ((await found.json()) as { subscribers?: { id: number }[] }).subscribers?.[0]?.id;
  if (!id) return false;
  const tags = await fetch(`${KIT}/subscribers/${id}/tags?per_page=1000`, { headers, cache: 'no-store' });
  if (!tags.ok) throw new Error(`Kit tags ${tags.status}`);
  return (((await tags.json()) as { tags?: { name: string }[] }).tags ?? []).some((t) => t.name === tagName);
}

async function sendLink(to: string, link: string, apiKey: string, from: string) {
  const text = [
    'Here is your sign-in link for the Reset Your Sleep Full Pack.',
    '',
    link,
    '',
    `It works for ${LINK_MINUTES} minutes and keeps you signed in on this device for about three months. Ask for a new one any time from the same page.`,
    '',
    'If you did not ask for this, you can ignore it.',
    '',
    'Steven Booth',
    'Steven Booth is a Qualified Acupuncture Practitioner in the Byron Bay region of Australia.',
    '299 Myocum Road, Ewingsdale NSW 2481 · 0427 111 460',
  ].join('\n');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [to], reply_to: CONTACT_EMAIL, subject: 'Your sign-in link for the Full Pack', text }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
}

// One request a minute per address, per server instance. A light brake, not a wall.
const recent = new Map<string, number>();

export async function POST(req: Request) {
  const env = process.env;
  if (!emailSignInReady(env)) return NextResponse.json({ ok: false, reason: 'not-ready' }, { status: 503 });

  let body: { email?: unknown; next?: unknown; website?: unknown };
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, reason: 'bad-request' }, { status: 400 }); }
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, reason: 'email' }, { status: 400 });
  }

  // The answer is the same whether or not the address bought the pack, so
  // this form cannot be used to find out who has.
  const same = NextResponse.json({ ok: true });
  if (typeof body.website === 'string' && body.website) return same; // a field people never see; bots fill it

  const now = Date.now();
  if ((recent.get(email) ?? 0) > now - 60_000) return same;
  recent.set(email, now);
  if (recent.size > 5000) recent.clear();

  try {
    if (await isBuyer(email, env.KIT_API_KEY!, env.KIT_BUYER_TAG || 'rys-buyer')) {
      const token = await signToken('link', LINK_MINUTES * 60, env.PACK_SESSION_SECRET!);
      const origin = env.PACK_ORIGIN || new URL(req.url).origin;
      const next = safeNext(typeof body.next === 'string' ? body.next : null);
      const link = `${origin}/api/pack/verify?t=${encodeURIComponent(token)}${next === '/pack' ? '' : `&next=${encodeURIComponent(next)}`}`;
      await sendLink(email, link, env.RESEND_API_KEY!, env.PACK_FROM || `Steven Booth <${CONTACT_EMAIL}>`);
    }
  } catch (e) {
    console.error('pack sign-in:', e instanceof Error ? e.message : 'failed');
    return NextResponse.json({ ok: false, reason: 'send' }, { status: 502 });
  }
  return same;
}
