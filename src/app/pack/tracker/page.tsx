import type { Metadata } from 'next';
import { Band } from '@/components/Page';
import { PackHeader, PackNext } from '@/components/Pack';
import { HabitTracker } from '@/components/HabitTracker';

export const metadata: Metadata = { title: 'Thirty days, two habits' };

export default function TrackerPage() {
  return (
    <>
      <article>
        <PackHeader image="valley-mist" adds="Only in the Full Pack. It counts the two habits Day 5 of the free reset asks you to keep." title="Thirty days, two habits" when="A tool to keep" lede="Daylight in the first hour. Real dark in the last. Nothing else is counted.">
          <p className="mt-6 max-w-prose">
            Most trackers count thirty things and reward a streak. This one counts the two that carry the weight, and
            does not keep score. Tick them when you have done them and look back at the month when it is full.
          </p>
        </PackHeader>
        <Band tone="plain" id="tracker" label="tracker">
          <h2 id="tracker-h" className="sr-only">Your thirty days</h2>
          <HabitTracker />
        </Band>
        <PackNext next={{ href: '/pack/planner', label: 'The fortnight planner' }} />
      </article>
    </>
  );
}
