/**
 * Line drawings for the four movements of Embrace the Sun. Simple, sexless
 * figures in the page's own colours, so they stay legible in every light mode.
 */
type Pose = 'root' | 'gather' | 'receive' | 'pour';

const ARMS: Record<Pose, string> = {
  root: 'M50 52 L40 78 M50 52 L60 78',
  gather: 'M50 52 Q30 62 22 74 M50 52 Q70 62 78 74',
  receive: 'M50 52 Q36 34 38 14 M50 52 Q64 34 62 14',
  pour: 'M50 52 Q42 60 44 70 M50 52 Q58 60 56 70',
};

export function EmbraceFigure({ pose, label }: { pose: Pose; label: string }) {
  return (
    <svg viewBox="0 0 100 130" role="img" aria-label={label} className="h-auto w-full max-w-[8rem]">
      <path d="M12 44 A38 38 0 0 1 88 44" fill="none" stroke="rgb(var(--rys-ornament))" strokeWidth="1" strokeDasharray="2 4" />
      <circle cx="50" cy={pose === 'receive' ? 8 : 20} r="5" fill="rgb(var(--rys-ornament) / 0.6)" />
      <circle cx="50" cy="38" r="8" fill="none" stroke="rgb(var(--rys-ink))" strokeWidth="2" />
      <path d="M50 46 L50 88 M50 88 L40 122 M50 88 L60 122" fill="none" stroke="rgb(var(--rys-ink))" strokeWidth="2" strokeLinecap="round" />
      <path d={ARMS[pose]} fill="none" stroke="rgb(var(--rys-ink))" strokeWidth="2" strokeLinecap="round" />
      {pose === 'pour' ? <path d="M50 30 L50 78" stroke="rgb(var(--rys-ornament))" strokeWidth="1.5" strokeDasharray="3 3" /> : null}
      {pose === 'pour' ? <circle cx="50" cy="80" r="3" fill="rgb(var(--rys-ornament))" /> : null}
      <line x1="20" y1="124" x2="80" y2="124" stroke="rgb(var(--rys-line))" strokeWidth="2" />
    </svg>
  );
}
