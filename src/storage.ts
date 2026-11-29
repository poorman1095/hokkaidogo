const KEY = 'hokkaidogo.v1';

interface Store {
  /** question id -> weight (higher = asked more often) */
  weights: Record<string, number>;
  /** question id -> times answered correctly */
  correct: Record<string, number>;
  rate?: number;
  lastTab?: Record<string, string>;
  /** favorite keys, e.g. "item:札幌駅" or "ex:札幌駅まで行きたいです。" */
  favs?: string[];
  cardTheme?: string;
}

let cache: Store | null = null;

function load(): Store {
  if (cache) return cache;
  let s: Store = { weights: {}, correct: {} };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) s = { ...s, ...JSON.parse(raw) };
  } catch {
    /* storage unavailable: keep in memory only */
  }
  cache = s;
  return s;
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(load()));
  } catch {
    /* ignore */
  }
}

export function getWeight(id: string): number {
  return load().weights[id] ?? 1;
}

export function recordAnswer(id: string, ok: boolean) {
  const s = load();
  const w = s.weights[id] ?? 1;
  s.weights[id] = ok ? Math.max(0.3, w * 0.6) : Math.min(8, w + 2);
  if (ok) s.correct[id] = (s.correct[id] ?? 0) + 1;
  save();
}

export function mistakeCount(prefix: string): number {
  return Object.entries(load().weights).filter(([id, w]) => id.startsWith(prefix) && w > 1.5).length;
}

export function resetProgress() {
  const s = load();
  s.weights = {};
  s.correct = {};
  save();
}

export function getRatePref(): number | undefined {
  return load().rate;
}
export function setRatePref(value: number) {
  load().rate = value;
  save();
}

export function getCardTheme(): string | undefined {
  return load().cardTheme;
}
export function setCardTheme(id: string) {
  load().cardTheme = id;
  save();
}

export function isFav(key: string): boolean {
  return load().favs?.includes(key) ?? false;
}

/** Toggle a favorite; returns the new state. */
export function toggleFav(key: string): boolean {
  const s = load();
  const favs = s.favs ?? [];
  const on = !favs.includes(key);
  s.favs = on ? [...favs, key] : favs.filter((k) => k !== key);
  save();
  return on;
}

/** Stable sort: favorites first, original order otherwise. */
export function favFirst<T>(list: T[], keyOf: (x: T) => string): T[] {
  return list
    .map((x, i) => ({ x, i, f: isFav(keyOf(x)) ? 0 : 1 }))
    .sort((a, b) => a.f - b.f || a.i - b.i)
    .map((e) => e.x);
}

export function getLastTab(page: string): string | undefined {
  return load().lastTab?.[page];
}
export function setLastTab(page: string, tab: string) {
  const s = load();
  s.lastTab = { ...(s.lastTab ?? {}), [page]: tab };
  save();
}
