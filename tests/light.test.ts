import { describe, it, expect, beforeAll } from 'vitest';
import { LIGHT_SCRIPT } from '../src/lib/lightScript';

type Rys = {
  sunTimes: (now: number, lat: number, lng: number) => { rise: number; set: number };
  resolve: (now: number, s: { mode?: string; city?: string }) => string;
};
let rys: Rys;

beforeAll(() => {
  const g: any = { localStorage: { getItem: () => null }, document: { documentElement: { setAttribute: () => {} } } };
  g.window = g;
  // The script reads the address for ?light= previews and the night screen.
  new Function('window', 'localStorage', 'document', 'location', LIGHT_SCRIPT)(g, g.localStorage, g.document, { pathname: '/', search: '' });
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
