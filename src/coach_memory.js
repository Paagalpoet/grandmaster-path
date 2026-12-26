// Adaptive Coach Memory — 100% offline long-term learner model (~4 KB)
// Tracks: per-theme accuracy, most-asked doubts, SM-2 spaced repetition on blunders, & Daily Weak-Spot Plan.

const MEMORY_KEY = 'gm_path_memory_v1';
const DAY_MS = 24 * 60 * 60 * 1000;
const SR_INTERVALS_DAYS = [1, 3, 7]; // Stage 0->1: 1d, 1->2: 3d, 2->3: 7d, 3+: Mastered!

const DEFAULT_MEMORY = {
  themeStats: {}, // { 'Fork': { solves: 0, misses: 0, lastAt: '' } }
  doubts: {},     // { 'fork': { label: 'fork', count: 0, lastAt: '' } }
  blunderSchedule: {}, // { blunderId: { stage: 0, dueAt: ms } }
  lessonMisses: {} // { lessonId: count }
};

export function createMemoryStore(storage = null) {
  const s = storage || (typeof localStorage !== 'undefined' ? localStorage : null);

  function load() {
    if (!s) return structuredClone(DEFAULT_MEMORY);
    try {
      const raw = s.getItem(MEMORY_KEY);
      if (!raw) return structuredClone(DEFAULT_MEMORY);
      const parsed = JSON.parse(raw);
      return {
        themeStats: parsed.themeStats || {},
        doubts: parsed.doubts || {},
        blunderSchedule: parsed.blunderSchedule || {},
        lessonMisses: parsed.lessonMisses || {}
      };
    } catch {
      return structuredClone(DEFAULT_MEMORY);
    }
  }

  function save(data) {
    if (!s) return;
    try { s.setItem(MEMORY_KEY, JSON.stringify(data)); } catch {}
  }

  function recordThemeResult(theme, solved) {
    if (!theme || theme === 'My Blunders') return;
    const data = load();
    const cur = data.themeStats[theme] || { solves: 0, misses: 0, lastAt: '' };
    if (solved) cur.solves++;
    else cur.misses++;
    cur.lastAt = new Date().toISOString().slice(0, 10);
    data.themeStats[theme] = cur;
    save(data);
  }

  function recordLessonMiss(lessonId) {
    if (!lessonId) return;
    const data = load();
    data.lessonMisses[lessonId] = (data.lessonMisses[lessonId] || 0) + 1;
    save(data);
  }

  function recordDoubt(intentId, rawQuestion) {
    if (!intentId || intentId === 'greeting' || intentId.startsWith('cmd_')) return;
    const data = load();
    const cleanLabel = String(rawQuestion || intentId.replace(/_/g, ' ')).trim().slice(0, 38);
    const cur = data.doubts[intentId] || { label: cleanLabel, count: 0, lastAt: '' };
    cur.count++;
    cur.label = cleanLabel || cur.label;
    cur.lastAt = new Date().toISOString().slice(0, 10);
    data.doubts[intentId] = cur;
    save(data);
  }

  // Spaced repetition update for a personal blunder puzzle:
  // returns { mastered: boolean, nextDays: number, stage: number }
  function reviewBlunder(blunderId, solved, nowMs = Date.now()) {
    const data = load();
    const cur = data.blunderSchedule[blunderId] || { stage: 0, dueAt: nowMs };
    if (!solved) {
      data.blunderSchedule[blunderId] = { stage: 0, dueAt: nowMs };
      save(data);
      return { mastered: false, nextDays: 0, stage: 0 };
    }
    const nextStage = cur.stage + 1;
    if (nextStage > SR_INTERVALS_DAYS.length) {
      delete data.blunderSchedule[blunderId];
      save(data);
      return { mastered: true, nextDays: 0, stage: nextStage };
    }
    const days = SR_INTERVALS_DAYS[cur.stage];
    data.blunderSchedule[blunderId] = { stage: nextStage, dueAt: nowMs + days * DAY_MS };
    save(data);
    return { mastered: false, nextDays: days, stage: nextStage };
  }

  function isBlunderDue(blunderId, nowMs = Date.now()) {
    const data = load();
    const entry = data.blunderSchedule[blunderId];
    if (!entry) return true; // brand-new blunder is due immediately!
    return entry.dueAt <= nowMs;
  }

  function getDueBlunders(blunderList, nowMs = Date.now()) {
    const data = load();
    return (blunderList || []).filter(b => {
      const entry = data.blunderSchedule[b.id];
      return !entry || entry.dueAt <= nowMs;
    });
  }

  function getWeakestTheme() {
    const data = load();
    let worst = null;
    for (const [theme, st] of Object.entries(data.themeStats)) {
      const total = st.solves + st.misses;
      if (total === 0) continue;
      const accuracy = Math.round((st.solves / total) * 100);
      if (!worst || accuracy < worst.accuracy || (accuracy === worst.accuracy && st.misses > worst.misses)) {
        worst = { theme, accuracy, solves: st.solves, misses: st.misses, total };
      }
    }
    return worst;
  }

  function getTopDoubts(limit = 3) {
    const data = load();
    return Object.entries(data.doubts)
      .map(([id, info]) => ({ id, ...info }))
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }

  function exportAll() {
    return load();
  }

  function importAll(raw) {
    if (!raw || typeof raw !== 'object') return;
    save({
      themeStats: raw.themeStats || {},
      doubts: raw.doubts || {},
      blunderSchedule: raw.blunderSchedule || {},
      lessonMisses: raw.lessonMisses || {}
    });
  }

  return {
    recordThemeResult,
    recordLessonMiss,
    recordDoubt,
    reviewBlunder,
    isBlunderDue,
    getDueBlunders,
    getWeakestTheme,
    getTopDoubts,
    exportAll,
    importAll
  };
}

export const coachMemory = createMemoryStore();
