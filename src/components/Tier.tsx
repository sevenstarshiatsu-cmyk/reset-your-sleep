/**
 * Evidence tiers. Each has its own shape as well as its name, so the mark
 * never depends on colour alone and survives red mode and print.
 */
export type TierKind = 'established' | 'classical' | 'observation' | 'synthesis' | 'contested';

export const TIERS: Record<TierKind, { label: string; meaning: string }> = {
  established: { label: 'Established physiology', meaning: 'Well replicated in human research.' },
  classical: { label: 'Classical Chinese medicine', meaning: 'What the older map says. A tradition, not a trial.' },
  observation: { label: 'Clinical observation', meaning: 'What practitioners see often. Not yet tested properly.' },
  synthesis: { label: 'Informed synthesis', meaning: 'Steven joining the two maps. A reasoned reading, not a finding.' },
  contested: { label: 'Contested', meaning: 'The research disagrees with itself. Said plainly where it applies.' },
};

export function TierGlyph({ kind, size = 10 }: { kind: TierKind; size?: number }) {
  const s = size;
  const c = s / 2;
  const common = { stroke: 'currentColor', strokeWidth: 1.3 } as const;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} aria-hidden="true" className="inline-block shrink-0">
      {kind === 'established' && <circle cx={c} cy={c} r={c - 1} fill="currentColor" />}
      {kind === 'classical' && <rect x={c} y={0.8} width={c * 1.1} height={c * 1.1} transform={`rotate(45 ${c} ${c})`} fill="currentColor" />}
      {kind === 'observation' && <circle cx={c} cy={c} r={c - 1} fill="none" {...common} />}
      {kind === 'synthesis' && <rect x={c} y={0.8} width={c * 1.1} height={c * 1.1} transform={`rotate(45 ${c} ${c})`} fill="none" {...common} />}
      {kind === 'contested' && <path d={`M${c} 1 L${s - 1} ${s - 1} L1 ${s - 1} Z`} fill="none" {...common} />}
    </svg>
  );
}

export function Tier({ kind }: { kind: TierKind }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[0.875rem] leading-none text-muted">
      <span className="text-gold"><TierGlyph kind={kind} size={11} /></span>
      {TIERS[kind].label}
    </span>
  );
}

export function TierLegend({ kinds }: { kinds?: TierKind[] }) {
  const list = kinds ?? (Object.keys(TIERS) as TierKind[]);
  return (
    <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
      {list.map((k) => (
        <div key={k}>
          <dt className="flex items-center gap-2 text-[0.9rem] text-gold"><TierGlyph kind={k} size={11} />{TIERS[k].label}</dt>
          <dd className="mt-0.5 pl-[19px] text-[0.9rem] leading-snug text-muted">{TIERS[k].meaning}</dd>
        </div>
      ))}
    </dl>
  );
}
