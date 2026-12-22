import type { Metadata } from 'next';
import Link from 'next/link';
import { SignInForm } from '@/components/SignInForm';
import { packMode, safeNext } from '@/lib/packAuth';
import { FULL_PACK_URL } from '@/content/links';

export const metadata: Metadata = { title: 'Sign in to the Full Pack', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default function SignIn({ searchParams }: { searchParams: { next?: string; expired?: string } }) {
  const next = safeNext(searchParams.next ?? null);
  const mode = packMode(process.env);
  return (
    <article className="mx-auto max-w-2xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
      <p className="text-[0.95rem] text-muted"><Link href="/" className="inline-flex min-h-[var(--rys-touch)] items-center text-muted">The free reset</Link></p>
      <h1 className="mt-1 text-[2.6rem] sm:text-[3.4rem]">The Full Pack</h1>
      <p className="mt-4 font-serif text-[1.4rem] italic leading-snug text-muted">
        For people who have bought the pack. Sign in with a link sent to your email.
      </p>

      {searchParams.expired ? (
        <p role="status" className="mt-6 rounded-xl border border-gold/60 bg-surface px-4 py-3">
          That link has expired or has already been replaced. Ask for a fresh one below.
        </p>
      ) : null}

      <div className="mt-8">
        {mode === 'open' ? (
          <div className="rounded-2xl border border-line bg-surface px-5 py-5 sm:px-7">
            <p>This is a preview build, so the pack is open without signing in.</p>
            <Link href={next} className="rys-primary mt-4 inline-flex min-h-[3rem] items-center rounded-full bg-ink px-7 text-canvas no-underline">Open the Full Pack</Link>
          </div>
        ) : mode === 'closed' ? (
          <div className="rounded-2xl border border-line bg-surface px-5 py-5 sm:px-7">
            <p>The Full Pack is not open yet. It opens with the launch.</p>
          </div>
        ) : (
          <SignInForm next={next} />
        )}
      </div>

      <p className="mt-10 text-muted">
        Not a pack owner yet? <Link href={FULL_PACK_URL} className="text-gold">See what is in the Full Pack</Link>.
      </p>
    </article>
  );
}
