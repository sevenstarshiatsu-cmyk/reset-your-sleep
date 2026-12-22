import { describe, it, expect } from 'vitest';
import { packMode, emailSignInReady, signToken, verifyToken, sameSecret, safeNext } from '../src/lib/packAuth';

const SECRET = 'a-long-test-secret-that-is-not-real';

describe('pack access mode', () => {
  it('is open on a preview with no secret', () => expect(packMode({ VERCEL_ENV: 'preview' })).toBe('open'));
  it('is closed in production with no secret', () => expect(packMode({ VERCEL_ENV: 'production' })).toBe('closed'));
  it('is gated wherever a secret is set', () => {
    expect(packMode({ VERCEL_ENV: 'production', PACK_SESSION_SECRET: SECRET })).toBe('gated');
    expect(packMode({ VERCEL_ENV: 'preview', PACK_SESSION_SECRET: SECRET })).toBe('gated');
  });
  it('needs Kit and Resend as well as the secret for email sign-in', () => {
    expect(emailSignInReady({ PACK_SESSION_SECRET: SECRET })).toBe(false);
    expect(emailSignInReady({ PACK_SESSION_SECRET: SECRET, KIT_API_KEY: 'k', RESEND_API_KEY: 'r' })).toBe(true);
  });
});

describe('pack tokens', () => {
  it('accepts its own token of the right kind', async () => {
    const t = await signToken('session', 60, SECRET);
    expect(await verifyToken(t, 'session', SECRET)).toBe(true);
  });
  it('rejects a link token used as a session, and the reverse', async () => {
    expect(await verifyToken(await signToken('link', 60, SECRET), 'session', SECRET)).toBe(false);
    expect(await verifyToken(await signToken('session', 60, SECRET), 'link', SECRET)).toBe(false);
  });
  it('rejects an expired token', async () => {
    const t = await signToken('link', 60, SECRET, Date.now() - 120_000);
    expect(await verifyToken(t, 'link', SECRET)).toBe(false);
  });
  it('rejects another secret, a changed body and rubbish', async () => {
    const t = await signToken('session', 60, SECRET);
    expect(await verifyToken(t, 'session', 'another-secret')).toBe(false);
    const [body, sig] = t.split('.');
    const forged = btoa(JSON.stringify({ k: 'session', exp: 9999999999 })).replace(/=+$/, '');
    expect(await verifyToken(`${forged}.${sig}`, 'session', SECRET)).toBe(false);
    expect(await verifyToken(`${body}.${sig}.x`, 'session', SECRET)).toBe(false);
    for (const junk of ['', 'abc', '.', 'a.b', undefined, null]) expect(await verifyToken(junk, 'session', SECRET)).toBe(false);
  });
  it('compares secrets exactly', async () => {
    expect(await sameSecret('abc', 'abc')).toBe(true);
    expect(await sameSecret('abc', 'abd')).toBe(false);
    expect(await sameSecret('abc', 'abcd')).toBe(false);
  });
});

describe('where a reader is sent after signing in', () => {
  it('keeps them inside the pack', () => {
    expect(safeNext('/pack/why-3am')).toBe('/pack/why-3am');
    expect(safeNext('/pack')).toBe('/pack');
    for (const bad of ['https://evil.example', '//evil.example', '/day-1', '/pack/../x', '/pack?x=1', null, undefined, '']) expect(safeNext(bad)).toBe('/pack');
  });
});
