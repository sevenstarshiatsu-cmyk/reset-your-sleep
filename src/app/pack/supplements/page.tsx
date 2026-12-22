import type { Metadata } from 'next';
import type React from 'react';
import { Band, SectionHead } from '@/components/Page';
import { PackHeader, PackNext, PackFoot, Box } from '@/components/Pack';
import { Tier } from '@/components/Tier';

export const metadata: Metadata = { title: 'Supplements, one by one' };

const OPTIONS: { name: string; what: string; how: string; evidence: string }[] = [
  { name: 'Magnesium L-threonate', what: 'Magnesium bound to threonic acid, promoted for crossing into the brain more readily than other forms.', how: 'Magnesium supports the calming GABA system and the regulation of the stress response.', evidence: 'The “crosses into the brain” story rests largely on animal work and manufacturer-linked studies; independent human sleep trials are limited. Interesting, not established.' },
  { name: 'Magnesium glycinate', what: 'Magnesium bound to the amino acid glycine; generally gentle on the gut.', how: 'Tops up a mineral involved in nervous-system regulation; the glycine half may add a mild effect of its own.', evidence: 'Magnesium’s link to sleep is most convincing in people who are actually low in it, which is common but not universal. Not a sedative.' },
  { name: 'Glycine', what: 'A simple amino acid.', how: 'Appears to encourage a small drop in core body temperature, a natural pre-sleep signal.', evidence: 'A handful of small human studies, promising but far from definitive.' },
  { name: 'L-theanine', what: 'An amino acid found in tea, associated with calm alertness.', how: 'Eases an over-aroused state; it does not sedate.', evidence: 'Reasonable for stress and arousal; softer for sleep itself.' },
  { name: 'Saffron extract', what: 'A standardised extract of the spice.', how: 'Effects on mood-regulating pathways that may indirectly support sleep where low mood and poor sleep travel together.', evidence: 'A growing set of small trials; better than much of the field, still emerging.' },
];

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <p><span className="text-[0.85rem] uppercase tracking-wide text-muted">{label}</span><br />{children}</p>
);

export default function Supplements() {
  return (
    <>
      <article>
        <PackHeader image="herb-jars" adds="Goes further than Day 4 of the free reset, which gives the short answer."
          title="Supplements, one by one"
          when="When you are curious"
          lede="A calm, plain guide to what you will see discussed everywhere: what each thing is thought to do, and how strong the evidence really is."
        >
          <div className="mt-8">
            <Box title="Please read first">
              <p>
                This is general information. It is not a recommendation to take anything, and I sell nothing from this
                page. There are no doses or protocols here, on purpose: the right approach is individual and depends
                on your health, your medications and your own picture.
              </p>
              <p>
                Supplements can interact with medicines and are not suitable for everyone. If you take any medication
                or have a health condition, or are pregnant or breastfeeding, bring this up with your primary care
                provider before you start anything new; your pharmacist can check interactions.
              </p>
            </Box>
          </div>
        </PackHeader>

        <Band tone="soft" id="first" label="first">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHead id="first-h">Fix the light before you reach for the bottle</SectionHead>
              <p className="mt-4 max-w-prose">
                Almost everyone arrives at supplements too early. The changes that matter most for sleep are free:
                morning light, dark warm evenings, a consistent wake time, and sensible timing of caffeine, alcohol and
                food. Supplements, at their best, are a small support around a foundation that is already in place,
                not a substitute for it.
              </p>
            </div>
            <Box title="The stacking trap" tone="line">
              <p>
                The most common mistake is taking six things at once, just in case. If you stack half a dozen
                supplements and your sleep improves, you have learned nothing about what helped, and you may be
                spending money, adding interactions and masking a cause worth finding. If anything is tried at all, it
                is one thing at a time, for a clear reason.
              </p>
            </Box>
          </div>
        </Band>

        <Band tone="plain" id="options" label="options">
          <SectionHead id="options-h" tiers={<Tier kind="contested" />}>The commonly discussed options</SectionHead>
          <p className="mt-3 max-w-prose text-muted">
            Evidence varies and is noted for each. &ldquo;Proposed mechanism&rdquo; means the current best
            explanation, not settled fact.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {OPTIONS.map((o) => (
              <div key={o.name} className="space-y-3 rounded-2xl border border-line bg-canvas px-5 py-5">
                <h3 className="text-[1.5rem]">{o.name}</h3>
                <Row label="What it is">{o.what}</Row>
                <Row label="Proposed mechanism">{o.how}</Row>
                <Row label="Evidence">{o.evidence}</Row>
              </div>
            ))}
            <div className="space-y-3 rounded-2xl border border-gold/60 bg-surface px-5 py-5">
              <h3 className="text-[1.5rem]">Melatonin</h3>
              <p>
                Melatonin is the hormone your own body makes in darkness, mainly a <em>timing</em> signal, not a
                sedative. In Australia, as a medicine it is prescription-regulated, so it is a conversation for your
                doctor or pharmacist, not something to buy online or self-source.
              </p>
            </div>
          </div>
        </Band>

        <Band tone="soft" id="classical" label="classical">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHead id="classical-h" tiers={<Tier kind="classical" />}>How the classical tradition thinks about it</SectionHead>
              <p className="mt-4 max-w-prose">
                Chinese medicine has its own long literature on sleep, and its herbal formulas are chosen on an
                individual <em>pattern</em>, never on a symptom. Two people who both wake at 3am may be read quite
                differently, which is exactly the judgement that cannot be made from a page. That is why no formula is
                named here.
              </p>
            </div>
            <Box title="Herbs are not benign">
              <p>
                They are pharmacologically active and can interact with prescribed medicines: licorice, common in
                formulas, can raise blood pressure and lower potassium, and several herbs affect blood clotting, which
                matters alongside blood thinners or regular aspirin.
              </p>
              <p>
                Nothing should be bought online or combined on the strength of something you read, and your pharmacist
                should know about everything you take, herbal included.
              </p>
            </Box>
          </div>
        </Band>

        <Band tone="deep" id="leaves" label="leaves">
          <div className="max-w-prose">
            <SectionHead id="leaves-h">Where this leaves you</SectionHead>
            <p className="mt-4 font-serif text-[1.3rem] leading-snug text-ink">
              Fix the light and the rhythm first. If, after that, a specific support seems worth considering, choose
              one thing, for a clear reason, and talk it through with someone who knows your whole picture. The goal
              is never a bigger pile of bottles. It is a body given the signals it was waiting for, so it needs less
              help to do what it already knows how to do.
            </p>
          </div>
        </Band>

        <PackNext next={{ href: '/pack/getting-help', label: 'When to get help, and where' }} />
        <p className="mx-auto max-w-5xl px-5 pb-2 text-[0.85rem] text-muted sm:px-8">
          General information only. Not medical advice or a recommendation to use any substance. Some items mentioned
          are prescription-regulated in Australia.
        </p>
        <PackFoot />
      </article>
    </>
  );
}
