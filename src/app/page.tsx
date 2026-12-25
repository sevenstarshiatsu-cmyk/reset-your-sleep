import Link from 'next/link';
import Image from 'next/image';
import { PageTop, Band, NextBand } from '@/components/Page';
import { DAYS, ANCHOR_TARGETS } from '@/content/days';
import { hasImage } from '@/lib/files';

// The emails link to /#day-0 and so on (RYS 04). Each day now has its own page,
// so an email anchor is sent straight on to it before anything is drawn.
const redirect = `(function(){var t=${JSON.stringify(ANCHOR_TARGETS)};var h=location.hash.slice(1);if(!t[h])return;var p=t[h].split('#');location.replace(p[0]+location.search+(p[1]?'#'+p[1]:''));})();`;

const TOOLS = [
  { href: '/log', title: 'The two-week sleep log', text: 'One short entry a night, kept on your own device.' },
  { href: '/night', title: 'Awake in the night', text: 'A dim red screen with only what helps at 3am.' },
  { href: '/morning-light#timer', title: 'Morning light timer', text: 'How long to stay out, by the kind of sky.' },
];

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
      <PageTop image="dusk-hills" />
      <header className="mx-auto max-w-5xl px-5 pt-8 sm:px-8 sm:pt-12">
        <h1 className="max-w-[16ch] text-[2.9rem] sm:text-[4.25rem]">Darker nights. Brighter mornings.</h1>
        <p className="mt-5 max-w-prose font-serif text-[1.45rem] italic leading-snug text-muted sm:text-[1.6rem]">
          A free reset in five days and six emails. Everything for each day lives here, and nothing expires.
        </p>
      </header>

      <Band tone="plain" label="days">
        <h2 id="days-h" className="sr-only">The five days</h2>
        <ol className="grid gap-x-10 gap-y-2 md:grid-cols-2">
          {DAYS.map((d) => (
            <li key={d.n} id={`day-${d.n}`} className="scroll-mt-4">
              <Link href={d.href} className="group grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-4 border-t border-line py-5 no-underline sm:grid-cols-[7rem_minmax(0,1fr)]">
                {hasImage(d.image) ? (
                  <Image src={`/img/${d.image}.jpg`} alt="" width={240} height={240} sizes="112px" className="rys-image aspect-square w-full rounded-xl object-cover" />
                ) : (
                  <span className="aspect-square w-full rounded-xl bg-surface" />
                )}
                <span className="min-w-0">
                  <span className="block text-[0.95rem] text-muted">{d.n === 0 ? `${d.label}, before you start` : d.label}</span>
                  <span className="block font-serif text-[1.6rem] leading-tight text-ink group-hover:text-gold">{d.title}</span>
                  <span className="mt-1 block text-[0.95rem] text-muted">{d.teaser}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone="soft" label="tools">
        <h2 id="tools-h" className="text-[2rem]">Tools to keep</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {TOOLS.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="block h-full rounded-2xl border border-line bg-canvas px-5 py-5 no-underline">
                <span className="block font-serif text-[1.4rem] leading-tight text-ink">{t.title}</span>
                <span className="mt-1 block text-[0.95rem] text-muted">{t.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="plain" id="join" label="join">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="join-h" className="text-[2rem]">Start the reset</h2>
          <p className="mx-auto mt-3 max-w-prose">
            The five days arrive by email. The first comes as soon as you confirm your address, then one a day at about
            6 pm. Free, and you can leave with one click.
          </p>
          <div className="mt-6 rounded-2xl border border-dashed border-line px-4 py-6 text-muted">
            The sign-up form goes here.
          </div>
        </div>
      </Band>

      <Band tone="deep" id="extra" label="extra">
        <div className="max-w-prose">
          <h2 id="extra-h" className="text-[2rem]">Extra, for the curious: the electrically quiet bedroom</h2>
          <p className="mt-2 font-serif text-[1.2rem] italic text-muted">Optional, and more speculative than anything above.</p>
          <p className="mt-4">
            Some people argue that the electromagnetic environment we sleep in (the router, the phone charging by the
            bed, the devices a hand&rsquo;s width from the head) shapes our nights alongside light. Whether it affects
            sleep in a way that matters is genuinely unsettled. I include it because the changes cost nothing and take
            nothing away: phone on flight mode and far from reach, nothing charging by your head, Wi-Fi on a timer
            overnight. Do the light habits first.
          </p>
        </div>
      </Band>

      <NextBand home next={{ href: '/day-0', label: 'Begin with Day 0' }} />
    </>
  );
}
