// Adaptive Coach Memory v3.0 — 100% offline long-term learner model
// Pillars: Skill-by-Skill Mini-Elo, Root-Cause Blunder Tagging, Doubt->Match Reminders,
// SM-2 Spaced Repetition on blunders, Adaptive Puzzle Picker, & Adaptive AI bias.

import { PIECE_VALUES } from './engine.js';

const MEMORY_KEY = 'gm_path_memory_v1';
const DAY_MS = 24 * 60 * 60 * 1000;
const SR_INTERVALS_DAYS = [1, 3, 7];

const ROOT_CAUSE_META = {
  missed_mate: { label: 'Missed Checkmate', lessonId: 'tac-4', tip: 'Always scan CHECKS first (CCT) before quiet moves!' },
  hanging_piece: { label: 'Hanging Pieces (LPDO)', lessonId: 'open-3', tip: 'Pause before moving: is any friendly piece left unguarded?' },
  early_queen: { label: 'Early Queen Moves', lessonId: 'open-3', tip: 'Wake up knights & bishops before bringing out your queen!' },
  delayed_castle: { label: 'Delayed Castling', lessonId: 'open-2', tip: 'Aim to castle within your first 8–10 moves!' },
  missed_check: { label: 'Missed Forcing Check', lessonId: 'brk-1', tip: 'Checks narrow down opponent replies — inspect them first.' },
  bad_trade: { label: 'Unfavorable Trade', lessonId: 'tac-2', tip: 'Check piece values (P=1, N/B=3, R=5, Q=9) and recaptures.' },
  missed_tactic: { label: 'Missed Tactic', lessonId: 'tac-1', tip: 'Run the CCT checklist (Checks, Captures, Threats) every turn.' }
};

export function getRootCauseMeta(key) {
  return ROOT_CAUSE_META[key] || ROOT_CAUSE_META.missed_tactic;
}

// Root-cause classifier for real mistakes/blunders in Coached Match
export function classifyBlunder(preGame, postGame, move, bestMove, cpLoss) {
  if (bestMove) {
    const testBest = preGame.clone();
    const bm = testBest.makeMove(bestMove.from, bestMove.to, bestMove.promotion || 'q');
    if (bm && testBest.getGameStatus().reason === 'checkmate') return 'missed_mate';
  }
  const preH = new Set(preGame.getHangingSquares().filter(h => h.color === move.color).map(h => h.sq));
  const postH = postGame.getHangingSquares().filter(h => h.color === move.color);
  if (postH.some(h => !preH.has(h.sq))) return 'hanging_piece';

  if (move.piece === 'q' && preGame.fullmove <= 6 && !move.captured) return 'early_queen';

  const legalPre = preGame.getLegalMoves(move.color);
  if (preGame.fullmove >= 8 && !preGame.isEndgame() && !move.castle && legalPre.some(m => m.castle)) {
    return 'delayed_castle';
  }
  if (move.captured && PIECE_VALUES[move.captured] < PIECE_VALUES[move.piece] && cpLoss >= 140) {
    return 'bad_trade';
  }
  if (bestMove) {
    const t2 = preGame.clone();
    t2.makeMove(bestMove.from, bestMove.to, bestMove.promotion || 'q');
    if (t2.inCheck(t2.turn)) return 'missed_check';
  }
  return 'missed_tactic';
}

const DEFAULT_MEMORY = {
  themeStats: {},
  skillElos: {},       // { 'Fork': 1024, 'Mate in 1': 1140, ... }
  rootCauseCounts: {}, // { 'hanging_piece': 3, ... }
  doubts: {},
  blunderSchedule: {},
  lessonMisses: {}
};

function eloUpdate(playerElo, puzzleElo, win, K = 32) {
  const expected = 1 / (1 + Math.pow(10, (puzzleElo - playerElo) / 400));
  const next = Math.round(playerElo + K * ((win ? 1 : 0) - expected));
  return Math.max(600, Math.min(2200, next));
}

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
        skillElos: parsed.skillElos || {},
        rootCauseCounts: parsed.rootCauseCounts || {},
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

  function recordThemeResult(theme, solved, puzzleDifficulty = 1000) {
    if (!theme || theme === 'My Blunders') return;
    const data = load();
    const cur = data.themeStats[theme] || { solves: 0, misses: 0, lastAt: '' };
    if (solved) cur.solves++;
    else cur.misses++;
    cur.lastAt = new Date().toISOString().slice(0, 10);
    data.themeStats[theme] = cur;

    // Pillar 1: Skill-by-Skill Mini-Elo update!
    const oldElo = data.skillElos[theme] ?? 1000;
    data.skillElos[theme] = eloUpdate(oldElo, puzzleDifficulty || 1000, solved, 32);
    save(data);
  }

  function getSkillElos() {
    const data = load();
    const core = ['Mate in 1', 'Mate in 2', 'Fork', 'Pin/Skewer', 'Discovered', 'Deflection', 'Endgame', 'Opening'];
    return core.map(skill => ({
      skill,
      elo: data.skillElos[skill] ?? 1000,
      stats: data.themeStats[skill] || { solves: 0, misses: 0 }
    }));
  }

  function getLowestSkill() {
    const list = getSkillElos();
    return list.sort((a, b) => a.elo - b.elo)[0];
  }

  // Pick an unsolved puzzle right inside the player's zone of proximal development (skillElo ± 160)
  function pickAdaptivePuzzle(allPuzzles, solvedIds = []) {
    const solvedSet = new Set(solvedIds);
    const data = load();
    const pool = allPuzzles.filter(p => !p.isBlunder && !solvedSet.has(p.id));
    const list = pool.length > 0 ? pool : allPuzzles.filter(p => !p.isBlunder);
    if (list.length === 0) return null;

    // Prioritize weakest theme with unsolved puzzles available
    const skills = getSkillElos().sort((a, b) => a.elo - b.elo);
    for (const sk of skills) {
      const themed = list.filter(p => p.theme === sk.skill);
      if (themed.length === 0) continue;
      const inZone = themed.filter(p => Math.abs((p.difficulty || 1000) - sk.elo) <= 180);
      const candidates = inZone.length > 0 ? inZone : themed;
      return { puzzle: candidates[Math.floor(Math.random() * candidates.length)], targetSkill: sk.skill, targetElo: sk.elo };
    }
    const targetElo = data.skillElos['Mate in 1'] ?? 1000;
    return { puzzle: list[Math.floor(Math.random() * list.length)], targetSkill: 'Tactics', targetElo };
  }

  // Pillar 2: Record root-cause habit across Coached Matches
  function recordBlunderCause(causeKey) {
    if (!causeKey) return;
    const data = load();
    data.rootCauseCounts[causeKey] = (data.rootCauseCounts[causeKey] || 0) + 1;
    save(data);
  }

  function getTopRootCause() {
    const data = load();
    const entries = Object.entries(data.rootCauseCounts).sort((a, b) => b[1] - a[1]);
    if (entries.length === 0) return null;
    const [key, count] = entries[0];
    return { key, count, ...getRootCauseMeta(key) };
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

  // Pillar 3: Doubt -> Next-Game Live Reminder (fires once per doubt per match!)
  function getLiveDoubtNudge(game, side, alreadyShown = new Set()) {
    const data = load();
    const doubtIds = Object.keys(data.doubts || {});
    if (doubtIds.length === 0) return null;

    const has = (...ids) => ids.some(id => (data.doubts[id]?.count || 0) > 0);
    const legal = game.getLegalMoves(side);

    if (!alreadyShown.has('castle') && has('why_castle', 'king_status') && !game.isEndgame() && legal.some(m => m.castle)) {
      alreadyShown.add('castle');
      return 'Remember your earlier doubt about castling? Castling is legal right now — great time to tuck your king safely!';
    }
    if (!alreadyShown.has('hanging') && has('hanging_danger', 'which_save_first', 'first_step_checklist')) {
      const mine = game.getHangingSquares().filter(h => h.color === side);
      if (mine.length > 0) {
        alreadyShown.add('hanging');
        return `Reminder from your past doubts: check your ${mine[0].type === 'q' ? 'queen' : mine[0].type === 'r' ? 'rook' : mine[0].type === 'b' ? 'bishop' : mine[0].type === 'n' ? 'knight' : 'pawn'} on ${mine[0].sq} before moving!`;
      }
    }
    if (!alreadyShown.has('endgame') && has('endgame_guide', 'opposition', 'tarrasch') && game.isEndgame()) {
      alreadyShown.add('endgame');
      return 'Reminder from your endgame doubts: your king is a fighting piece now — march it toward the center!';
    }
    if (!alreadyShown.has('fork') && has('fork', 'is_queen_dying') && game.fullmove >= 4 && game.fullmove <= 12) {
      alreadyShown.add('fork');
      return 'Reminder from your earlier fork question: watch sneaky knight jumps toward f7/f2 and c7/c2!';
    }
    return null;
  }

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
    return !entry || entry.dueAt <= nowMs;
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

  function exportAll() { return load(); }
  function importAll(raw) {
    if (!raw || typeof raw !== 'object') return;
    save({
      themeStats: raw.themeStats || {},
      skillElos: raw.skillElos || {},
      rootCauseCounts: raw.rootCauseCounts || {},
      doubts: raw.doubts || {},
      blunderSchedule: raw.blunderSchedule || {},
      lessonMisses: raw.lessonMisses || {}
    });
  }

  return {
    recordThemeResult,
    getSkillElos,
    getLowestSkill,
    pickAdaptivePuzzle,
    recordBlunderCause,
    getTopRootCause,
    recordLessonMiss,
    recordDoubt,
    getLiveDoubtNudge,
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
