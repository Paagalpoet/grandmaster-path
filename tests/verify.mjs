import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ChessGame, START_FEN } from '../src/engine.js';
import { CAMPAIGN_LESSONS, DOJO_PUZZLES, OPENING_LAB } from '../src/curriculum.js';
import { chessToSpeech } from '../src/voice.js';
import { answerCoachQuestion, getDictionaryStats } from '../src/coach_brain.js';
import { parseVoiceMove } from '../src/voice_parser.js';
import { parseUciInfoLine, cpLossToAccuracy, stockfish } from '../src/stockfish_bridge.js';
import { createMemoryStore, classifyBlunder } from '../src/coach_memory.js';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function perft(game, depth) {
  if (depth === 0) return 1;
  let nodes = 0;
  for (const m of game.getLegalMoves(game.turn)) {
    const st = game._applyRaw(m);
    nodes += perft(game, depth - 1);
    game._undoRaw(st);
  }
  return nodes;
}

console.log('1) Checking standard chess move generator (Perft)...');
const start = new ChessGame(START_FEN);
assert.equal(perft(start, 1), 20, 'Depth 1 must be 20');
assert.equal(perft(start, 2), 400, 'Depth 2 must be 400');
assert.equal(perft(start, 3), 8902, 'Depth 3 must be 8902');
console.log('   OK: perft(1)=20, perft(2)=400, perft(3)=8902');

console.log('2) Checking special rules (en passant, castling, checkmate, stalemate)...');
const ep = new ChessGame('rnbqkbnr/ppp1pppp/8/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 2');
assert.ok(ep.moveUci('e5d6'), 'En passant capture e5xd6 must be legal');
assert.equal(ep.getPiece('d5'), null, 'Captured pawn on d5 must be removed');

const mate = new ChessGame('rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3');
const ms = mate.getGameStatus();
assert.equal(ms.over, true);
assert.equal(ms.reason, 'checkmate');
assert.equal(ms.result, 'b');

const stale = new ChessGame('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1');
const ss = stale.getGameStatus();
assert.equal(ss.over, true);
assert.equal(ss.reason, 'stalemate');
assert.equal(ss.result, 'draw');

const aiTest = new ChessGame(START_FEN);
const best = aiTest.getBestMove(2, 0);
assert.ok(best && best.move, 'AI must return a legal best move');
console.log(`   OK: special rules pass; AI opening move = ${best.move.from}${best.move.to}`);

console.log('3) Validating ALL Campaign Lessons...');
for (const lesson of CAMPAIGN_LESSONS) {
  const g = new ChessGame(lesson.fen);
  if (lesson.skipFirstReply && lesson.firstReply) {
    assert.ok(g.moveUci(lesson.firstReply.move), `Lesson ${lesson.id} firstReply ${lesson.firstReply.move} illegal!`);
  }
  assert.equal(g.turn, lesson.playerColor, `Lesson ${lesson.id} wrong turn at start`);
  for (let i = 0; i < lesson.steps.length; i++) {
    const step = lesson.steps[i];
    for (const acc of step.accepts) {
      const testG = g.clone();
      const mv = testG.moveUci(acc);
      assert.ok(mv, `Lesson ${lesson.id} step ${i} accepted move ${acc} is ILLEGAL!`);
    }
    const chosen = step.accepts[0];
    assert.ok(g.moveUci(chosen), `Lesson ${lesson.id} step ${i} primary move ${chosen} failed`);
    if (step.reply) {
      assert.ok(g.moveUci(step.reply), `Lesson ${lesson.id} step ${i} reply ${step.reply} is ILLEGAL!`);
    }
  }
  console.log(`   OK: ${lesson.id} (${lesson.title})`);
}

console.log('4) Validating ALL Dojo Puzzles...');
for (const puz of DOJO_PUZZLES) {
  const g = new ChessGame(puz.fen);
  assert.equal(g.turn, puz.playerColor, `Puzzle ${puz.id} wrong side to move`);
  for (const acc of puz.accepts) {
    const testG = g.clone();
    const mv = testG.moveUci(acc);
    assert.ok(mv, `Puzzle ${puz.id} move ${acc} is ILLEGAL!`);
    if (puz.theme === 'Mate in 1') {
      const st = testG.getGameStatus();
      assert.equal(st.reason, 'checkmate', `Puzzle ${puz.id} (${acc}) is NOT checkmate! Got ${JSON.stringify(st)}`);
    }
  }
  console.log(`   OK: ${puz.id} (${puz.title} — ${puz.theme})`);
}

console.log('5) Validating ALL Opening Lab lines...');
for (const op of OPENING_LAB) {
  const g = new ChessGame(START_FEN);
  for (const step of op.moves) {
    const mv = g.moveUci(step.uci);
    assert.ok(mv, `Opening ${op.id} move ${step.uci} is ILLEGAL!`);
  }
  console.log(`   OK: ${op.id} (${op.name}, ${op.moves.length} moves)`);
}

console.log('6) Checking PGN export & PWA offline assets...');
const pgnGame = new ChessGame(START_FEN);
pgnGame.moveUci('e2e4');
pgnGame.moveUci('e7e5');
pgnGame.moveUci('g1f3');
const pgn = pgnGame.exportPGN({ white: 'You', black: 'Club Rookie', result: '*' });
assert.ok(pgn.includes('[White "You"]'), 'PGN missing White header');
assert.ok(pgn.includes('1. e4 e5 2. Nf3 *'), `PGN moves mismatch: ${pgn}`);

const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'manifest.json'), 'utf8'));
assert.equal(manifest.display, 'standalone', 'Manifest must use standalone display');
for (const icon of manifest.icons) {
  assert.ok(fs.existsSync(path.join(rootDir, icon.src)), `Missing manifest icon: ${icon.src}`);
}
assert.ok(fs.existsSync(path.join(rootDir, 'sw.js')), 'Missing sw.js service worker');
const swSource = fs.readFileSync(path.join(rootDir, 'sw.js'), 'utf8');
assert.ok(swSource.includes('./src/voice.js'), 'sw.js must cache ./src/voice.js');
assert.ok(swSource.includes('./src/coach_brain.js'), 'sw.js must cache ./src/coach_brain.js');
assert.ok(swSource.includes('./src/voice_parser.js'), 'sw.js must cache ./src/voice_parser.js');
assert.ok(swSource.includes('./src/puzzles_db.js'), 'sw.js must cache ./src/puzzles_db.js');
assert.ok(swSource.includes('./src/openings_db.js'), 'sw.js must cache ./src/openings_db.js');
assert.ok(swSource.includes('./src/stockfish_bridge.js'), 'sw.js must cache ./src/stockfish_bridge.js');
assert.ok(swSource.includes('./src/coach_memory.js'), 'sw.js must cache ./src/coach_memory.js');
console.log('   OK: PGN export, manifest.json, PNG/SVG icons, and sw.js verified');

console.log('7) Checking Voice Coach chess notation-to-speech...');
assert.equal(chessToSpeech('O-O'), 'castles kingside');
assert.equal(chessToSpeech('O-O-O'), 'castles queenside');
assert.equal(chessToSpeech('Nxf7#'), 'knight takes f7, checkmate!');
assert.equal(chessToSpeech('Qh5+'), 'queen h5, check');
assert.equal(chessToSpeech('d8=Q+'), 'd8 promotes to queen, check');
assert.equal(chessToSpeech('exd5'), 'e takes d5');
assert.ok(chessToSpeech('Tier 1 · ★ CCT').includes('Checks, Captures, and Threats'));
assert.ok(!chessToSpeech('Best ★ · Move 1').includes('★'));
console.log('   OK: chessToSpeech handles castling, captures, checks, mates, promotions, and symbols');

console.log('8) Checking Offline Phrase & Problem-Catch Coach Dictionary...');
const dStats = getDictionaryStats();
assert.ok(dStats.intents >= 40 && dStats.phrases >= 180, `Dictionary too small: ${JSON.stringify(dStats)}`);
const gAsk = new ChessGame(START_FEN);
gAsk.moveUci('e2e4');
gAsk.moveUci('e7e5');
const aBest = answerCoachQuestion('hey coach what should i do right now', gAsk, 'w');
assert.equal(aBest.matched, true);
assert.equal(aBest.intentId, 'best_move');
assert.ok(aBest.arrows && aBest.arrows.length === 1, 'Best move answer must provide a green arrow');
const aFork = answerCoachQuestion('explain knight fork', gAsk, 'w');
assert.equal(aFork.intentId, 'fork');
assert.ok(aFork.text.toLowerCase().includes('two or more'));
const aDanger = answerCoachQuestion('is anything hanging', gAsk, 'w');
assert.equal(aDanger.intentId, 'hanging_danger');
const aCmd = answerCoachQuestion('flip board', gAsk, 'w');
assert.equal(aCmd.command, 'flip');
const aCCT = answerCoachQuestion('run cct', gAsk, 'w');
assert.equal(aCCT.intentId, 'cct_scan');
console.log(`   OK: ${dStats.intents} intents, ${dStats.phrases} trigger phrases; live & dictionary answers pass!`);

console.log('9) Checking Phonetic Voice Move Parser & Fuzzy Dictionary Typos...');
const vg = new ChessGame(START_FEN);
const m1 = parseVoiceMove('night f free', vg);
assert.equal(m1?.status, 'move', 'Should parse "night f free"');
assert.equal(m1?.normalized, 'Nf3');
const m2 = parseVoiceMove('pawn before', vg);
assert.equal(m2?.status, 'move');
assert.equal(m2?.normalized, 'b4');
const m3 = parseVoiceMove('e too e for', vg);
assert.equal(m3?.status, 'move');
assert.equal(m3?.normalized, 'e4');
const m4 = parseVoiceMove('play see for', vg);
assert.equal(m4?.status, 'move');
assert.equal(m4?.normalized, 'c4');
const mGuard = parseVoiceMove('what is a knight fork', vg);
assert.equal(mGuard, null, 'Questions must NEVER execute as chess moves!');
const cg = new ChessGame('r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4');
const mCast = parseVoiceMove('short cassel', cg);
assert.equal(mCast?.status, 'move');
assert.equal(mCast?.normalized, 'O-O');
const mCap = parseVoiceMove('bishop see for', new ChessGame('rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 2'));
assert.equal(mCap?.normalized, 'Bc4');
const mFuzzyFork = answerCoachQuestion('expalin night forck', vg, 'w');
assert.equal(mFuzzyFork.intentId, 'fork');
const mFuzzyCastle = answerCoachQuestion('should i cassel', cg, 'w');
assert.equal(mFuzzyCastle.intentId, 'king_status');
const mRead = answerCoachQuestion('read the board', cg, 'w');
assert.equal(mRead.intentId, 'read_board');
const mWhy = answerCoachQuestion('why this approch', cg, 'w', {
  mode: 'campaign',
  lesson: CAMPAIGN_LESSONS[0],
  stepHint: CAMPAIGN_LESSONS[0].steps[0].hint
});
assert.equal(mWhy.matched, true, '"why this approch" must match!');
assert.equal(mWhy.intentId, 'why_this_context');
assert.ok(mWhy.text.includes(CAMPAIGN_LESSONS[0].takeaway));
const mWhyShort = answerCoachQuestion('whats the point', cg, 'w');
assert.equal(mWhyShort.intentId, 'why_this_context');
const mThreat = answerCoachQuestion('what happens if i ignore', new ChessGame('rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2'), 'b');
assert.equal(mThreat.intentId, 'if_ignore_threat');
assert.ok(mThreat.arrows && mThreat.arrows[0]?.color === 'red', 'Threat preview must return a RED arrow!');
const mQueen = answerCoachQuestion('is my queen going to die', cg, 'w');
assert.equal(mQueen.intentId, 'is_queen_dying');
const mSave = answerCoachQuestion('what should i save first', new ChessGame('4k3/8/8/8/3q4/2N5/8/4K3 w - - 0 1'), 'w');
assert.equal(mSave.intentId, 'which_save_first');
const mCheat = answerCoachQuestion('why did my pawn disappear', cg, 'w');
assert.equal(mCheat.intentId, 'pawn_disappeared');
assert.ok(mCheat.text.toLowerCase().includes('en passant'));
const mTouch = answerCoachQuestion('can kings touch', cg, 'w');
assert.equal(mTouch.intentId, 'two_kings_touch');
const mCmdNext = answerCoachQuestion('next puzzle', cg, 'w');
assert.equal(mCmdNext.command, 'step_next');
const mAmb = parseVoiceMove('knight d2', new ChessGame('4k3/8/8/8/8/8/8/1N3NK1 w - - 0 1'));
assert.equal(mAmb?.status, 'ambiguous', 'Two knights reaching d2 must trigger ambiguity clarification!');
console.log('   OK: "night f free"->Nf3, "pawn before"->b4, "short cassel"->O-O, ambiguity check, & fuzzy typos all pass!');

console.log('10) Checking Stockfish UCI parser, Accuracy % formula & fallback Multi-PV...');
const parsedInfo = parseUciInfoLine('info depth 14 multipv 2 score cp 42 pv e2e4 e7e5 g1f3');
assert.equal(parsedInfo.depth, 14);
assert.equal(parsedInfo.multipv, 2);
assert.equal(parsedInfo.scoreCp, 42);
assert.equal(parsedInfo.uci, 'e2e4');
const parsedMate = parseUciInfoLine('info depth 10 multipv 1 score mate 3 pv h5f7');
assert.equal(parsedMate.mate, 3);
assert.ok(parsedMate.scoreCp > 28000);
assert.ok(cpLossToAccuracy(0) >= 99.5, '0 cpLoss must give ~100% accuracy');
assert.ok(cpLossToAccuracy(300) < 40, '300 cpLoss must give low accuracy');
const mpv = await stockfish.analyzePosition(new ChessGame(START_FEN), { multiPv: 3, moveTimeMs: 400 });
assert.equal(mpv.lines.length, 3, 'Fallback Multi-PV must return 3 candidate moves');
console.log(`   OK: UCI parser, Accuracy %, and Multi-PV fallback (${mpv.lines.map(l => l.san).join(', ')}) pass!`);

console.log('11) Checking Adaptive Coach Memory & Spaced Repetition (SM-2)...');
const memMap = new Map();
const mockStorage = { getItem: k => memMap.get(k) || null, setItem: (k, v) => memMap.set(k, v) };
const mem = createMemoryStore(mockStorage);
mem.recordThemeResult('Mate in 1', true);
mem.recordThemeResult('Mate in 1', true);
mem.recordThemeResult('Fork', true);
mem.recordThemeResult('Fork', false);
mem.recordThemeResult('Fork', false);
assert.equal(mem.getWeakestTheme().theme, 'Fork', 'Weakest theme must be Fork (33%)!');
assert.equal(mem.getWeakestTheme().accuracy, 33);
mem.recordDoubt('fork', 'explain knight fork');
mem.recordDoubt('fork', 'knight fork');
mem.recordDoubt('why_castle', 'why castle');
assert.equal(mem.getTopDoubts(1)[0].id, 'fork');
assert.equal(mem.getTopDoubts(1)[0].count, 2);
const t0 = 1_000_000_000_000;
const DAY = 86400 * 1000;
assert.equal(mem.isBlunderDue('b1', t0), true);
assert.equal(mem.reviewBlunder('b1', true, t0).nextDays, 1);
assert.equal(mem.isBlunderDue('b1', t0 + 1000), false);
assert.equal(mem.isBlunderDue('b1', t0 + DAY + 1), true);
assert.equal(mem.reviewBlunder('b1', true, t0 + DAY + 1).nextDays, 3);
assert.equal(mem.reviewBlunder('b1', true, t0 + 4 * DAY + 1).nextDays, 7);
assert.equal(mem.reviewBlunder('b1', true, t0 + 12 * DAY + 1).mastered, true);
console.log('   OK: Theme tracking, weakest-theme detection, doubt log, and 1d->3d->7d->mastered SM-2 pass!');

console.log('12) Checking Adaptive Coach v3.0 (Skill Elo, Blunder Tagger, Doubt Nudges, Sweet-Spot Picker)...');
mem.recordThemeResult('Fork', true, 1200);
const forkSkill = mem.getSkillElos().find(s => s.skill === 'Fork');
assert.ok(forkSkill && forkSkill.elo > 950, 'Fork Skill Elo should update dynamically');
const adaptivePick = mem.pickAdaptivePuzzle(DOJO_PUZZLES, []);
assert.ok(adaptivePick && adaptivePick.puzzle && adaptivePick.targetSkill, 'Adaptive picker must return a puzzle');
// Root-cause blunder tagger: early queen
const eqPre = new ChessGame(START_FEN);
eqPre.moveUci('e2e4'); eqPre.moveUci('e7e5');
const eqPost = eqPre.clone();
const qm = eqPost.moveUci('d1h5');
assert.equal(classifyBlunder(eqPre, eqPost, qm, null, 180), 'early_queen', 'Should classify early queen move!');
// Root-cause: missed mate
const mmPre = new ChessGame('6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1');
const mmPost = mmPre.clone();
const badM = mmPost.moveUci('g1f1');
assert.equal(classifyBlunder(mmPre, mmPost, badM, { from: 'a1', to: 'a8' }, 9999), 'missed_mate');
// Doubt -> next-game live reminder
mem.recordDoubt('why_castle', 'why castle');
const castleGame = new ChessGame('r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4');
const nudge = mem.getLiveDoubtNudge(castleGame, 'w', new Set());
assert.ok(nudge && nudge.toLowerCase().includes('castl'), 'Should nudge about castling doubt when castling is legal!');
console.log('   OK: Skill-Elo, Adaptive Picker, Blunder Tagger, & Doubt->Match Nudges pass!');

console.log('\nALL CHECKS PASSED!');
