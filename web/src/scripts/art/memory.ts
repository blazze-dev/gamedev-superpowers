// What the visitor has practiced, kept in this browser only.
import type { ArtQuestion, Drill } from './types';

const KEY = 'gfg.art';
export const TOP_LEVEL = 10;

interface DrillRecord {
  /** 1 shows an obvious flaw, 10 a subtle one. */
  level: number;
  seen: number;
  right: number;
  last: number;
}

interface QuestionRecord {
  seen: number;
  right: number;
  /** Whether the latest answer was right. */
  known: boolean;
}

interface Memory {
  turn: number;
  drills: Record<string, DrillRecord>;
  questions: Record<string, QuestionRecord>;
}

const empty = (): Memory => ({ turn: 0, drills: {}, questions: {} });

function read(): Memory {
  try {
    return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return empty();
  }
}

let memory = read();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(memory));
  } catch {
    // Storage blocked: the levels last until the page closes.
  }
}

export function forgetAll() {
  memory = empty();
  save();
}

const fresh = (): DrillRecord => ({ level: 2, seen: 0, right: 0, last: -40 });
export const drillRecord = (id: string) => memory.drills[id] ?? fresh();

/** How big the flaw is at a level: 1 is obvious, 0.22 is subtle. */
export const flawSize = (level: number) => 1 - 0.78 * Math.min(1, Math.max(0, (level - 1) / (TOP_LEVEL - 1)));

export function recordPair(id: string, right: boolean) {
  const record = drillRecord(id);
  memory.drills[id] = {
    level: Math.min(TOP_LEVEL, Math.max(1, record.level + (right ? 1 : -2))),
    seen: record.seen + 1,
    right: record.right + Number(right),
    last: memory.turn++,
  };
  save();
}

export function recordQuestion(id: string, right: boolean) {
  const record = memory.questions[id] ?? { seen: 0, right: 0, known: false };
  memory.questions[id] = { seen: record.seen + 1, right: record.right + Number(right), known: right };
  save();
}

/** Weak, easy and long unseen drills come first, with some luck so that a round is never the same. */
export function nextDrill(pool: Drill[], recent: string[]): Drill {
  const skip = new Set(recent.slice(-Math.min(5, pool.length - 1)));
  const weight = ({ id }: Drill) => {
    const { seen, right, level, last } = drillRecord(id);
    const missed = seen ? 1 - right / seen : 0.5;
    return (0.4 + missed * 1.6 + (11 - level) * 0.06 + Math.min(1.2, (memory.turn - last) / 40)) * (0.55 + Math.random());
  };
  return pool
    .filter(({ id }) => !skip.has(id))
    .map((drill) => ({ drill, weight: weight(drill) }))
    .reduce((best, item) => (item.weight > best.weight ? item : best)).drill;
}

/** Missed questions first, then new ones, then the ones answered before. */
export function pickQuestions(pool: ArtQuestion[], count: number): ArtQuestion[] {
  const order = ({ id }: ArtQuestion) => {
    const record = memory.questions[id];
    return (record ? (record.known ? 2 : 0) : 1) + Math.random() * 1.4;
  };
  return pool
    .map((question) => ({ question, order: order(question) }))
    .sort((a, b) => a.order - b.order)
    .slice(0, count)
    .map(({ question }) => question);
}

export function pairStats(pool: Drill[]) {
  const seen = pool.filter(({ id }) => memory.drills[id]);
  const level = seen.reduce((sum, { id }) => sum + memory.drills[id].level, 0) / (seen.length || 1);
  return { seen: seen.length, level: seen.length ? Math.round(level) : 0 };
}

export function questionStats(pool: ArtQuestion[]) {
  return { known: pool.filter(({ id }) => memory.questions[id]?.known).length, total: pool.length };
}
