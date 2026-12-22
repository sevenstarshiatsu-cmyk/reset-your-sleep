import type { Metadata } from 'next';
import Link from 'next/link';
import { Band, MediaSlot, SectionHead } from '@/components/Page';
import { PackHeader, PackNext, PackFoot, Box } from '@/components/Pack';
import { AudioPlayer } from '@/components/AudioPlayer';
import { hasAudio } from '@/lib/files';
import { nextPiece } from '@/content/pack';

export const metadata: Metadata = { title: 'The recordings' };

// Each recording plays as soon as its file is in public/audio; until then
// the page shows a quiet slot with its title and length.
const TRACKS = [
  { file: 'sleep-induction-meditation.mp3', title: 'Sleep Induction Meditation', length: 'the full version, in Steven’s own voice', when: 'In bed, lights off, nothing left to do.', note: 'Steven’s own voice. Lie down first.' },
  { file: 'settling-the-body.mp3', title: 'Settling the Body for Sleep', length: '12 to 15 minutes, in Steven’s own voice', when: 'A lying-down practice, crown to soles.', note: 'Steven’s own voice. Lie down first.' },
  { file: 're-settle.mp3', title: 'The six-minute re-settle', length: 'about 6 minutes, in Steven’s own voice', when: 'For bedtime, or for when you wake. Also in the free reset.', note: 'Steven’s own voice. Phone face down. Also in the free reset.' },
  { file: 'embrace-the-sun.mp3', title: 'Embrace the Sun, spoken', length: 'about 3 minutes, in Steven’s own voice', when: 'For the morning, outdoors.', note: 'Steven’s own voice. For the first hour of the day.' },
];

export default function Listen() {
  const [meditation, body, resettle, sun] = TRACKS;
  const slot = (t: (typeof TRACKS)[number]) =>
    hasAudio(t.file) ? <AudioPlayer src={`/audio/${t.file}`} title={t.title} note={t.note} /> : <MediaSlot kind="audio" title={t.title} length={t.length} when={t.when} />;

  return (
    <>
      <article>
        <PackHeader image="headphones-pillow" adds="The free reset has the spoken wind-down and the six-minute re-settle, and both are here too. The other recordings are only in the Full Pack."
          title="The recordings"
          when="Tonight"
          lede="Nothing to read. Choose one, put the phone face down, and let someone else do the talking."
        >
          <div className="mt-8">
            <Box title="Before you press play">
              <p>
                These are for lying down in a safe place, never for driving or anything that needs your attention.
                Set the phone to flight mode and red first. Each recording saves to this device once played, so it
                works with no signal.
              </p>
            </Box>
          </div>
        </PackHeader>

        <Band tone="soft" id="night" label="night">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHead id="night-h">For the night</SectionHead>
              <p className="mt-4 max-w-prose">
                The meditation is the handover from the day. The body practice is for the nights when the mind will
                not follow instructions but the body will: attention travels slowly from the crown to the soles, and
                the breath settles low in the belly.
              </p>
            </div>
            <div className="space-y-3">
              {slot(meditation)}
              {slot(body)}
            </div>
          </div>
        </Band>

        <Band tone="plain" id="woken" label="woken">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-3 lg:order-2">
              {slot(resettle)}
              {hasAudio('wind-down-2.mp3') ? (
                <AudioPlayer src="/audio/wind-down-2.mp3" title="The wind-down, spoken" note="An AI version of Steven’s voice, made with his permission." />
              ) : null}
            </div>
            <div>
              <SectionHead id="woken-h">For the last hour, and the small hours</SectionHead>
              <p className="mt-4 max-w-prose">
                Six minutes, for bedtime or for when you surface at 3am. If you are awake now,{' '}
                <Link href="/pack/3am" className="text-gold">the 3am card</Link> is one red screen with nothing to
                read at length.
              </p>
            </div>
          </div>
        </Band>

        <Band tone="soft" id="morning" label="morning">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHead id="morning-h">For the morning</SectionHead>
              <p className="mt-4 max-w-prose">
                The spoken guide to the morning light practice, to take outside with you.{' '}
                <Link href="/morning-light" className="text-gold">The morning light page</Link> has the steps drawn
                out.
              </p>
            </div>
            <div>{slot(sun)}</div>
          </div>
        </Band>

        <PackNext next={nextPiece('listen')} />
        <PackFoot />
      </article>
    </>
  );
}
