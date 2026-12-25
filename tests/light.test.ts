import { describe, it, expect, beforeAll, afterEach, vi } from 'vitest';
import { LIGHT_SCRIPT } from '../src/lib/lightScript';

type Rys = {
  sunTimes: (now: number, lat: number, lng: number) => { rise: number; set: number };
  resolve: (now: number, s: { mode?: string; city?: string }) => string;
  read: () => { mode?: string };
  choose: (mode: string) => string;
};
let rys: Rys;
let session: ReturnType<typeof store>;

function store() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
}

beforeAll(() => {
  const g: any = { localStorage: store(), sessionStorage: store(), document: { documentElement: { setAttribute: () => {} } } };
  g.window = g;
  session = g.sessionStorage;
  // The script reads the address for ?light= previews and the night screen.
  new Function('window', 'localStorage', 'sessionStorage', 'document', 'location', LIGHT_SCRIPT)(g, g.localStorage, g.sessionStorage, g.document, { pathname: '/', search: '' });
  rys = g.__rys;
});

const utc = (iso: string) => Date.parse(iso);

describe('sun times', () => {
  it('Sydney, 21 Dec: sunrise about 18:40 UTC (5:40 AEDT), sunset about 09:05 UTC (8:05 pm AEDT)', () => {
    // Sydney at the solstice: sunrise about 5:41 am, sunset about 8:05 pm AEDT.
    const t = rys.sunTimes(utc('2026-12-21T02:00:00Z'), -33.87, 151.21);
    expect(Math.abs(t.set - utc('2026-12-21T09:05:00Z'))).toBeLessThan(6 * 60000);
    expect(Math.abs(t.rise - utc('2026-12-20T18:41:00Z'))).toBeLessThan(6 * 60000);
  });
});

describe('resolve', () => {
  it('manual choice always wins', () => {
    expect(rys.resolve(Date.now(), { mode: 'red' })).toBe('red');
  });
});

describe('choosing by hand', () => {
  afterEach(() => { vi.useRealTimers(); session.removeItem('rys:light'); });
  const others = () => {
    const clock = rys.resolve(Date.now(), {});
    const now = clock === 'red' ? 'night' : clock;
    return { clock, now, other: ['day', 'dusk', 'night'].find((m) => m !== now)! };
  };
  it('holds for the visit, then lets go after eight hours', () => {
    vi.useFakeTimers({ now: utc('2026-12-21T02:00:00Z') });
    const { other } = others();
    expect(rys.choose(other)).toBe(other);
    vi.advanceTimersByTime(7 * 3600000);
    expect(rys.read().mode).toBe(other);
    vi.advanceTimersByTime(2 * 3600000);
    expect(rys.read().mode).toBeUndefined();
  });
  it('picking what the clock says hands control back to the clock', () => {
    const { clock, now, other } = others();
    rys.choose(other);
    expect(rys.choose(now)).toBe(clock);
    expect(rys.read().mode).toBeUndefined();
  });
});
