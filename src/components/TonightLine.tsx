'use client';

import { useBedtime, clockAt, minutesOf } from '@/lib/bedtime';
import { MOMENTS } from '@/content/windDown';

/** A calendar file with one daily reminder per moment, made on the device. */
function reminderFile(bedtime: string) {
  const now = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  const stamp = `${now.getUTCFullYear()}${p(now.getUTCMonth() + 1)}${p(now.getUTCDate())}T${p(now.getUTCHours())}${p(now.getUTCMinutes())}00Z`;
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  const events = MOMENTS.map((m) => {
    const t = (((minutesOf(bedtime) - m.minutesBefore) % 1440) + 1440) % 1440;
    const start = `${now.getFullYear()}${p(now.getMonth() + 1)}${p(now.getDate())}T${p(Math.floor(t / 60))}${p(t % 60)}00`;
    return [
      'BEGIN:VEVENT',
      `UID:rys-${m.id}-${bedtime.replace(':', '')}@resetyoursleep.app`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${start}`,
      'DURATION:PT10M',
      'RRULE:FREQ=DAILY',
      `SUMMARY:${esc(`Wind-down: ${m.name}`)}`,
      `DESCRIPTION:${esc(m.items.map((i) => i.action).join('\n') + '\n\nresetyoursleep.app/wind-down')}`,
      'TRANSP:TRANSPARENT',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc(m.name)}`,
      'TRIGGER:PT0M',
      'END:VALARM',
      'END:VEVENT',
    ].join('\r\n');
  });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Reset Your Sleep//Wind-down//EN', 'CALSCALE:GREGORIAN', ...events, 'END:VCALENDAR'].join('\r\n');
}

/** The one-glance answer, with the bedtime setter and the reminder beside it. */
export function TonightLine() {
  const { bedtime, isSet, setBedtime } = useBedtime();
  const start = clockAt(bedtime, 90);

  function remind() {
    const blob = new Blob([reminderFile(bedtime)], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wind-down-reminders.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }

  return (
    <div className="mt-6 max-w-2xl rounded-2xl border border-line bg-surface px-5 py-4">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <label htmlFor="bedtime" className="text-muted">{isSet ? 'You go to bed at' : 'If you go to bed at'}</label>
        <input
          id="bedtime"
          type="time"
          value={bedtime}
          step={900}
          onChange={(e) => setBedtime(e.target.value)}
          className="min-h-[var(--rys-touch)] rounded-lg border border-line bg-canvas px-3 text-base text-ink"
        />
      </div>
      <p className="mt-2 font-serif text-[1.5rem] leading-snug text-ink">
        Tonight starts at {start}: overhead lights off.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
        <button
          type="button"
          onClick={remind}
          className="inline-flex min-h-[var(--rys-touch)] w-full items-center justify-center gap-2 rounded-full border border-ink px-5 text-[0.95rem] text-ink sm:w-auto"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5a4 4 0 0 0-4 4v3L2.5 11h11L12 8.5v-3a4 4 0 0 0-4-4zM6.5 13a1.5 1.5 0 0 0 3 0" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>
          Remind me as bedtime approaches
        </button>
        <a href="/night" className="inline-flex min-h-[var(--rys-touch)] items-center text-[0.95rem] text-gold">Awake in the night? Go straight there</a>
      </div>
      <p className="mt-1 text-[0.85rem] text-muted">
        Adds four daily reminders to your phone&rsquo;s calendar, one for each step below. Made on this device; nothing is sent.
      </p>
    </div>
  );
}
