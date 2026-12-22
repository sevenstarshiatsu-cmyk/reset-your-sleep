import type { Metadata } from 'next';
import { PageTop, DayHeader, Band, NextBand } from '@/components/Page';
import { SleepLog } from '@/components/SleepLog';
import { NightsCheck } from '@/components/NightsCheck';

export const metadata: Metadata = { title: 'Your two-week sleep log' };

export default function LogPage() {
  return (
    <>
      <PageTop image="notebook-lamp" />
      <article>
        <DayHeader label="Your sleep log. The five days:" title="Two weeks of noticing" lede="One line a night. Start tonight. On Day 5 you will see what to do with it.">
          <p className="mt-6 max-w-prose">
            Rough is fine and guessed times are fine: we are looking for the shape of a pattern, not precision. Not
            just when you woke, but how. Everything stays in this browser on this device.
          </p>
        </DayHeader>

        <Band tone="plain" id="log" label="log">
          <h2 id="log-h" className="mb-6 text-[2rem]">Your fortnight</h2>
          <SleepLog />
        </Band>

        <Band tone="soft" id="before" label="before">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14">
            <div>
              <h2 id="before-h" className="text-[2rem]">Before you start: six questions</h2>
              <p className="mt-3 max-w-prose text-muted">
                A snapshot of your nights as they are now. You will answer the same six after two weeks and see them
                side by side. No score, no label.
              </p>
            </div>
            <NightsCheck which="before" />
          </div>
        </Band>

        <Band tone="deep" id="read-it" label="read">
          <div className="max-w-prose">
            <h2 id="read-h" className="text-[2rem]">When it is full, read it back</h2>
            <p className="mt-3">Five minutes, three things to look for.</p>
            <ul className="mt-4 space-y-3">
              <li><strong className="font-semibold">The evenings.</strong> On the nights the last hour stayed dim, what followed?</li>
              <li><strong className="font-semibold">The mornings.</strong> Do the nights after an outdoor morning look different from the others?</li>
              <li><strong className="font-semibold">The hour.</strong> When you woke, was it the same hour each time, and the same letter?</li>
            </ul>
            <p className="mt-6 text-[0.9rem] text-muted">
              The log is also the most useful thing to bring if you talk to your primary care provider about your sleep.
            </p>
          </div>
        </Band>

        <NextBand next={{ href: '/wind-down', label: 'Back to tonight’s wind-down' }} />
      </article>
    </>
  );
}
