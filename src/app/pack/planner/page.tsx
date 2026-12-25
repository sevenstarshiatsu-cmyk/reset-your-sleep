import type { Metadata } from 'next';
import Link from 'next/link';
import { Band } from '@/components/Page';
import { PackHeader, PackNext } from '@/components/Pack';
import { Planner } from '@/components/Planner';

export const metadata: Metadata = { title: 'The fortnight planner' };

export default function PlannerPage() {
  return (
    <>
      <article>
        <PackHeader image="morning-bed" adds="Only in the Full Pack. It works alongside the sleep log from the free reset." title="One change at a time" when="A tool to keep" lede="Staged, not stacked. Hold one or two changes for a fortnight, so you can read what they did.">
          <p className="mt-6 max-w-prose">
            If six things change and the night improves, you have learned nothing about your own body. Choose one or
            two, tick them off each day, and at the end of two weeks write down what you noticed. Then keep them and
            add one, or choose afresh.
          </p>
        </PackHeader>
        <Band tone="plain" id="planner" label="planner">
          <h2 id="planner-h" className="sr-only">Your fortnight</h2>
          <Planner />
        </Band>
        <Band tone="soft" label="also">
          <div className="max-w-prose">
            <h2 id="also-h" className="text-[1.8rem]">If you only want the two anchors</h2>
            <p className="mt-3">
              Morning light and a dark last hour carry most of the weight. There is a plainer tracker for just those
              two, over thirty days.
            </p>
            <Link href="/pack/tracker" className="mt-2 inline-flex min-h-[var(--rys-touch)] items-center text-gold">Thirty days, two habits</Link>
          </div>
        </Band>
        <PackNext next={{ href: '/pack/strategies', label: 'The strategies, with the reasons' }} />
      </article>
    </>
  );
}
