import Link from 'next/link';

// The hub. Anchor names match the six emails (RYS 04): keep them stable.
const DAYS = [
  { id: 'day-0', day: 'Day 0', title: 'Turn the phone red tonight', href: null },
  { id: 'day-1', day: 'Day 1', title: 'Two maps of one night', href: null },
  { id: 'day-2', day: 'Day 2', title: 'The evening wind-down', href: '/wind-down' },
  { id: 'day-3', day: 'Day 3', title: 'Morning light', href: null },
  { id: 'day-4', day: 'Day 4', title: 'Is there something I can take?', href: null },
  { id: 'day-5', day: 'Day 5', title: 'Keeping the dark', href: null },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <header className="pt-10 sm:pt-16">
        <h1 className="max-w-[16ch] text-[2.9rem] sm:text-[4.25rem]">Darker nights. Brighter mornings.</h1>
        <p className="mt-5 max-w-prose text-muted">
          A free reset in five days and six emails. Everything for each day lives here.
        </p>
      </header>
      <ol className="mt-12 max-w-2xl">
        {DAYS.map((d) => (
          <li key={d.id} id={d.id} className="scroll-mt-6 border-t border-line py-5">
            <p className="text-[0.95rem] text-muted">{d.day}</p>
            {d.href ? (
              <Link href={d.href} className="font-serif text-[1.75rem] leading-tight text-ink">{d.title}</Link>
            ) : (
              <p className="font-serif text-[1.75rem] leading-tight text-muted">{d.title}</p>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-6 max-w-prose text-[0.9rem] text-muted">
        This is a preview. Only Day 2 is built so far.
      </p>
      {/* Remaining anchors the emails link to, so none of them lands nowhere. */}
      <span id="day-0-ipad" /><span id="day-0-android" /><span id="day-0-guide" /><span id="day-1-guide" />
      <span id="day-2-audio" /><span id="day-2-log" /><span id="day-3-reel" /><span id="extra" />
    </div>
  );
}
