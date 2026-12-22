import Link from 'next/link';
import { DAYS } from '@/content/days';

/** Day 0 to Day 5 in one row: where you are, and any other day in one tap. */
export function DayStrip({ day, label = 'The five-day reset, free' }: { day?: number; label?: string }) {
  return (
    <nav aria-label="The five-day reset" className="max-w-xl">
      <p className="text-[0.95rem] text-muted">{label}</p>
      <ol className="mt-2 grid grid-cols-6 gap-1.5">
        {DAYS.map((d) => (
          <li key={d.n}>
            <Link
              href={d.href}
              aria-current={d.n === day ? 'page' : undefined}
              aria-label={`${d.label}, ${d.short}`}
              className="flex min-h-[var(--rys-touch)] items-center justify-center rounded-xl border border-line text-[0.95rem] text-muted no-underline hover:border-gold aria-[current=page]:border-ink aria-[current=page]:font-semibold aria-[current=page]:text-ink"
            >
              <span className="hidden sm:inline">Day&nbsp;</span>{d.n}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
