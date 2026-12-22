import type { Metadata } from 'next';
import Link from 'next/link';
import { Band, SectionHead } from '@/components/Page';
import { NightSky } from '@/components/NightSky';
import { PackHeader, PackFoot } from '@/components/Pack';
import { PIECES, MORE, TOOLS } from '@/content/pack';
import { hasImage } from '@/lib/files';
import { packMode } from '@/lib/packAuth';
import { QUESTIONNAIRE_URL, SLEEP_REVIEW_URL, CONTACT_EMAIL } from '@/content/links';

export const metadata: Metadata = { title: 'The Full Pack', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default function PackHome() {
  const mode = packMode(process.env);
  return (
    <>
      <article className="rys-frames">
        <PackHeader image="full-pack" home title="Start here" lede="Thank you for buying the Full Pack. There is no need to read it all at once, and no prize for finishing.">
          <p className="mt-6 max-w-prose">
            Below is the order I would take it in, one piece a week, which is also the order my emails follow. Each
            piece opens with its own short version, so two minutes is enough to get the point of any of them.
          </p>
        </PackHeader>

        <Band tone="soft" id="order" label="order">
          <SectionHead id="order-h">A suggested order</SectionHead>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {PIECES.map((p, i) => (
              <li key={p.slug} className={i === 0 ? 'md:col-span-2' : ''}>
                <Link href={p.href} className="group grid h-full overflow-hidden rounded-2xl border border-line bg-canvas no-underline sm:grid-cols-[11rem_minmax(0,1fr)]">
                  {hasImage(p.image) ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`/img/${p.image}.jpg`} alt="" loading="lazy" className="rys-image h-40 w-full object-cover sm:h-full" />
                  ) : (
                    <span aria-hidden="true" className="block h-3 bg-[rgb(var(--rys-ornament)/0.3)] sm:h-full" />
                  )}
                  <span className="block px-5 py-5">
                    <span className="block text-[0.85rem] uppercase tracking-wide text-muted">{i + 1} · {p.when}</span>
                    <span className="mt-1 block font-serif text-[1.7rem] leading-tight text-ink">{p.title}</span>
                    <span className="mt-2 block text-ink">{p.teaser}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Band>

        <Band tone="plain" id="tools" label="tools">
          <SectionHead id="tools-h">Tools to keep</SectionHead>
          <p className="mt-3 max-w-prose text-muted">What you enter stays in this browser on this device. Nothing is sent anywhere.</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS.map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="block h-full rounded-2xl border border-line bg-surface px-5 py-5 no-underline">
                  <span className="block font-serif text-[1.4rem] leading-tight text-ink">{t.title}</span>
                  <span className="mt-2 block text-[0.95rem] text-muted">{t.teaser}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Band>

        <Band tone="soft" id="more" label="more">
          <SectionHead id="more-h">When you want them</SectionHead>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {MORE.map((p) => (
              <li key={p.slug}>
                <Link href={p.href} className="block h-full rounded-2xl border border-line bg-canvas px-5 py-5 no-underline">
                  <span className="block text-[0.85rem] uppercase tracking-wide text-muted">{p.when}</span>
                  <span className="mt-1 block font-serif text-[1.5rem] leading-tight text-ink">{p.title}</span>
                  <span className="mt-2 block text-ink">{p.teaser}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Band>

        <Band tone="deep" id="review" label="review">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="min-w-0">
              <SectionHead id="review-h">If you would like me to look at your own picture</SectionHead>
              <div className="mt-4 max-w-prose space-y-3">
                <p>
                  <strong className="font-semibold">The sleep questionnaire.</strong> A short questionnaire you
                  complete online. I read every one myself, and write back to you personally with what I notice and,
                  where it fits, what I suggest you try.
                </p>
                <p className="text-[0.95rem] text-muted">
                  Anything I suggest from your questionnaire is individual to you, but it has limits: I am working
                  from your written answers, not from a conversation. If you take any medication or have a health
                  condition, bring this up with your primary care provider before you start anything new.
                </p>
                <a href={QUESTIONNAIRE_URL} className="rys-primary inline-flex min-h-[3rem] items-center rounded-full bg-ink px-7 text-canvas no-underline">Complete the sleep questionnaire</a>
              </div>
            </div>
            <div className="min-w-0 rounded-2xl border border-line bg-canvas px-5 py-5 [overflow-wrap:anywhere] sm:px-7">
              <h3 className="text-[1.5rem]">A sleep review</h3>
              <p className="mt-1 text-muted">20 minutes by video · $180 AUD · for Full Pack owners</p>
              <div className="mt-3 space-y-3">
                <p>
                  A one-to-one conversation about your sleep. Before we meet you complete the questionnaire. Bring
                  your two-week sleep log. We read the two together and talk through what you have noticed and what
                  you might try next.
                </p>
                <p>Afterwards you receive a written plan made for you, and a brief check-in from me by email about two weeks later.</p>
                <p className="text-[0.95rem] text-muted">This is general wellbeing support. It is not a medical diagnosis and does not replace your primary care provider.</p>
                {SLEEP_REVIEW_URL ? (
                  <a href={SLEEP_REVIEW_URL} className="inline-flex min-h-[var(--rys-touch)] items-center text-gold">Book a sleep review</a>
                ) : (
                  <p className="text-muted">The booking link is in your pack emails, or write to <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold">{CONTACT_EMAIL}</a>.</p>
                )}
              </div>
            </div>
          </div>
        </Band>

        <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8" aria-labelledby="account-h">
          <h2 id="account-h" className="sr-only">Help and signing out</h2>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-muted [overflow-wrap:anywhere]">
              Something not working? Write to <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold">{CONTACT_EMAIL}</a>.
            </p>
            {mode !== 'closed' ? (
              <form action="/api/pack/sign-out" method="post">
                <button type="submit" className="min-h-[var(--rys-touch)] rounded-full border border-line px-5 text-muted">{mode === 'open' ? 'Preview: see the site as a free reader' : 'Sign out on this device'}</button>
              </form>
            ) : null}
          </div>
          <div className="-mx-5 mt-8 sm:-mx-8"><PackFoot /></div>
        </section>
      </article>
      <NightSky />
    </>
  );
}
