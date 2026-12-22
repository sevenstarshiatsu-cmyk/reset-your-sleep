'use client';

// The reader's current fortnight: up to two changes, a start date and a tick
// per day for each. Kept in this browser only. Shared by the menu on the
// strategies page and the planner.
export type Fortnight = { start: string; changes: string[]; days: Record<string, Record<string, boolean>>; note?: string };
export type PlannerState = { picks: string[]; current: Fortnight | null; past: Fortnight[] };

export const PLANNER_KEY = 'rys:pack:planner';
export const EMPTY_PLANNER: PlannerState = { picks: [], current: null, past: [] };
export const MAX_CHANGES = 2;

export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (s: string, n: number) => { const d = new Date(`${s}T12:00:00`); d.setDate(d.getDate() + n); return iso(d); };
export const pretty = (s: string) => new Date(`${s}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
export const dayNumber = (start: string, day: string) => Math.round((new Date(`${day}T12:00:00`).getTime() - new Date(`${start}T12:00:00`).getTime()) / 86400000) + 1;

export function loadPlanner(): PlannerState {
  try {
    const v = localStorage.getItem(PLANNER_KEY);
    if (!v) return EMPTY_PLANNER;
    const p = JSON.parse(v) as Partial<PlannerState>;
    return { picks: Array.isArray(p.picks) ? p.picks : [], current: p.current ?? null, past: Array.isArray(p.past) ? p.past : [] };
  } catch { return EMPTY_PLANNER; }
}
export function savePlanner(s: PlannerState) {
  try { localStorage.setItem(PLANNER_KEY, JSON.stringify(s)); } catch {}
  window.dispatchEvent(new Event('rys:planner'));
}
