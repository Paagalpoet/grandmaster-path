import {
  ChessGame, FILES, RANKS, START_FEN,
  coordToSq, sqToCoord, gradeMove, pieceName
} from './engine.js';
import { getPieceSvg, getPieceUnicode } from './pieces.js';
import { sound } from './audio.js';
import { voiceCoach } from './voice.js';
import { answerCoachQuestion, getDictionaryStats } from './coach_brain.js';
import { parseVoiceMove } from './voice_parser.js';
import { stockfish } from './stockfish_bridge.js';
import { coachMemory, classifyBlunder, getRootCauseMeta } from './coach_memory.js';
import {
  MASTERY_PRINCIPLES, CAMPAIGN_LESSONS, DOJO_PUZZLES, OPENING_LAB
} from './curriculum.js';

const STORAGE_KEY = 'gm_path_profile_v1';
const ACTIVE_GAME_KEY = 'gm_path_active_game_v1';
const SAVED_GAMES_KEY = 'gm_path_saved_games_v1';
const BLUNDERS_KEY = 'gm_path_blunders_v1';
let deferredInstallPrompt = null;

// Playable Endgame Conversion Drills (play straight to checkmate vs AI / Stockfish 19!)
const ENDGAME_DRILLS = [
  { id: 'ed-kq', name: 'K+Q vs K Mate', fen: '4k3/8/8/8/8/4K3/8/Q7 w - - 0 1', playerColor: 'w', goal: 'Shrink the king\'s box without stalemating and deliver checkmate!' },
  { id: 'ed-kr', name: 'K+R vs K Mate', fen: '4k3/8/8/8/8/4K3/8/R7 w - - 0 1', playerColor: 'w', goal: 'Use king opposition to drive the enemy king to the edge and mate!' },
  { id: 'ed-2r', name: 'Two Rooks Ladder', fen: '4k3/8/8/8/8/8/R6R/4K3 w - - 0 1', playerColor: 'w', goal: 'Alternate rolling both rooks up the ranks to deliver Ladder Mate!' },
  { id: 'ed-opp', name: 'King + Pawn Opposition', fen: '4k3/8/8/4P3/4K3/8/8/8 w - - 0 1', playerColor: 'w', goal: 'Keep your king IN FRONT of the e-pawn, promote to a queen, and mate!' },
  { id: 'ed-tarrasch', name: 'Rook + Passed Pawn', fen: '3k4/8/8/8/3P4/8/3R4/4K3 w - - 0 1', playerColor: 'w', goal: 'Tarrasch\'s Rule: keep your rook behind the passed pawn and promote!' },
  { id: 'ed-lucena', name: 'Lucena Bridge Win', fen: '1K1k4/1P6/8/8/8/8/r7/4R3 w - - 0 1', playerColor: 'w', goal: 'Classic Lucena position — push the b7 pawn to victory with rook shelter!' }
];

function loadBlunders() {
  try {
    const raw = localStorage.getItem(BLUNDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveBlunderPuzzle(preFen, playerColor, playedSan, bestSan, bestUci, cpLoss) {
  try {
    const list = loadBlunders();
    const posKey = preFen.split(' ').slice(0, 2).join(' ');
    if (list.some(b => b.fen.split(' ').slice(0, 2).join(' ') === posKey)) return;
    list.unshift({
      id: `bl_${Date.now()}`,
      title: `Fix: ${playedSan} → ${bestSan}`,
      theme: 'My Blunders',
      difficulty: 1200,
      fen: preFen,
      playerColor,
      accepts: [bestUci],
      hint: `In your match you played ${playedSan} (losing ~${(cpLoss / 100).toFixed(1)} pawns). Find the stronger move!`,
      explain: `${bestSan} was much stronger than ${playedSan} — nice job fixing your real game mistake!`,
      isBlunder: true
    });
    localStorage.setItem(BLUNDERS_KEY, JSON.stringify(list.slice(0, 40)));
  } catch {}
}

function removeBlunderById(id) {
  try {
    const list = loadBlunders().filter(b => b.id !== id);
    localStorage.setItem(BLUNDERS_KEY, JSON.stringify(list));
  } catch {}
}

function getAllDojoPuzzles() {
  return [...loadBlunders(), ...DOJO_PUZZLES];
}

const AI_PERSONAS = [
  { id: 'novice', name: 'Apprentice Bot', elo: 850, depth: 2, randomness: 165, timeMs: 250, desc: 'Makes human-like inaccuracies; great for practicing basics.' },
  { id: 'club', name: 'Club Rookie', elo: 1200, depth: 2, randomness: 75, timeMs: 450, desc: 'Develops well and grabs hanging pieces.' },
  { id: 'tactician', name: 'Tactician', elo: 1600, depth: 3, randomness: 22, timeMs: 750, desc: 'Uses opening book + iterative deepening + TT.' },
  { id: 'master', name: 'Master Mentor', elo: 2050, depth: 4, randomness: 0, timeMs: 1150, desc: 'Strongest offline engine: PVS + TT + full book!' }
];

// Build an instant Grandmaster Opening Book from all 16 Opening Lab repertoires!
const OPENING_BOOK = new Map();
(function buildOpeningBook() {
  for (const op of OPENING_LAB) {
    const g = new ChessGame(START_FEN);
    for (const step of op.moves) {
      const key = g.positionKey();
      const list = OPENING_BOOK.get(key) || [];
      if (!list.includes(step.uci)) list.push(step.uci);
      OPENING_BOOK.set(key, list);
      if (!g.moveUci(step.uci)) break;
    }
  }
})();

function attachOpeningBook(game) {
  game.lookupBookMove = () => {
    const key = game.positionKey();
    const candidates = OPENING_BOOK.get(key);
    if (!candidates || candidates.length === 0) return null;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    const legal = game.getLegalMoves(game.turn);
    return legal.find(m => (m.from + m.to + (m.promotion || '')) === chosen) || null;
  };
  return game;
}

const THEMES = ['maple', 'emerald', 'slate'];

const defaultProfile = {
  elo: 800,
  xp: 0,
  completedLessons: [],
  solvedPuzzles: [],
  streak: 0,
  theme: 'maple',
  muted: false,
  voiceEnabled: false,
  voiceRate: 1.0,
  voiceURI: '',
  visionBest: 0,
  dailyStreak: 0,
  dailyLastCompletedDate: '',
  daily: { date: '', lessonDone: false, puzzles: 0, openingDone: false, matchDone: false, bonusClaimed: false }
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function ensureDailyState() {
  const today = todayKey();
  if (!state.profile.daily || state.profile.daily.date !== today) {
    state.profile.daily = { date: today, lessonDone: false, puzzles: 0, openingDone: false, matchDone: false, bonusClaimed: false };
    saveProfile();
  }
  return state.profile.daily;
}

function markDailyProgress(kind) {
  const d = ensureDailyState();
  if (kind === 'lesson') d.lessonDone = true;
  if (kind === 'puzzle') d.puzzles = Math.min(5, (d.puzzles || 0) + 1);
  if (kind === 'opening') d.openingDone = true;
  if (kind === 'match') d.matchDone = true;
  if (!d.bonusClaimed && d.lessonDone && d.puzzles >= 5 && d.openingDone && d.matchDone) {
    d.bonusClaimed = true;
    state.profile.dailyStreak = (state.profile.dailyStreak || 0) + 1;
    state.profile.dailyLastCompletedDate = todayKey();
    grantReward(100, 15);
    sound.success();
    showToast(`Daily Workout Complete! +100 XP · Streak ${state.profile.dailyStreak} 🔥`);
  } else {
    saveProfile();
  }
}

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultProfile };
    return { ...defaultProfile, ...JSON.parse(raw) };
  } catch {
    return { ...defaultProfile };
  }
}

function saveProfile() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.profile));
  } catch {}
}

function loadActiveGame() {
  try {
    const raw = localStorage.getItem(ACTIVE_GAME_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveActiveGame() {
  try {
    if (state.mode !== 'spar' || state.replayGame) return;
    if (state.game.history.length === 0) {
      localStorage.removeItem(ACTIVE_GAME_KEY);
      return;
    }
    const payload = {
      ucis: state.game.history.map(h => h.uci),
      personaId: state.personaId,
      playerColor: state.playerColor,
      coachStrictness: state.coachStrictness,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(ACTIVE_GAME_KEY, JSON.stringify(payload));
  } catch {}
}

function clearActiveGame() {
  try { localStorage.removeItem(ACTIVE_GAME_KEY); } catch {}
}

function loadSavedGames() {
  try {
    const raw = localStorage.getItem(SAVED_GAMES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveGameToArchive(status) {
  try {
    if (state.game.history.length === 0) return;
    const persona = AI_PERSONAS.find(p => p.id === state.personaId) || AI_PERSONAS[1];
    const pgnResult = status.result === 'w' ? '1-0' : status.result === 'b' ? '0-1' : '1/2-1/2';
    const white = state.playerColor === 'w' ? 'You' : `${persona.name} (${persona.elo})`;
    const black = state.playerColor === 'b' ? 'You' : `${persona.name} (${persona.elo})`;
    const entry = {
      id: `g_${Date.now()}`,
      date: new Date().toISOString(),
      personaName: persona.name,
      personaElo: persona.elo,
      playerColor: state.playerColor,
      outcome: status.result === state.playerColor ? 'win' : (status.result === 'draw' ? 'draw' : 'loss'),
      reason: status.reason,
      moves: state.game.history.length,
      ucis: state.game.history.map(h => h.uci),
      pgn: state.game.exportPGN({ white, black, result: pgnResult })
    };
    const list = loadSavedGames();
    list.unshift(entry);
    localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(list.slice(0, 50)));
  } catch {}
}

function downloadTextFile(filename, content, mime = 'text/plain') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const state = {
  profile: loadProfile(),
  mode: 'campaign', // campaign | spar | dojo | openings
  game: new ChessGame(),
  orientation: 'w',
  selectedSq: null,
  legalTargets: [],
  lastMove: null,
  arrows: [],
  pendingPromo: null,

  // Visual X-ray overlays
  showControl: false,
  showCenter: false,
  showHanging: true,

  // Campaign state
  lessonIdx: 0,
  lessonStepIdx: 0,
  lessonComplete: false,

  // Dojo state
  puzzleIdx: 0,
  puzzleSolvedCurrent: false,
  dojoThemeFilter: 'All',
  dojoAwaitFinish: false,
  activePuzzleObj: null,

  // Sparring state
  personaId: 'club',
  playerColor: 'w',
  coachStrictness: 'all', // all | mistakes | off
  aiThinking: false,

  // Opening lab state
  openingId: OPENING_LAB[0].id,
  openingStep: 0,
  openingQuiz: false,
  openingQuizMistakes: 0,

  // Vision trainer state
  visionSubMode: 'coord', // coord | color
  visionTargetSq: 'e4',
  visionHideCoords: true,
  visionScore: 0,
  visionStreak: 0,
  visionTimeLeft: 0,
  visionTimerId: null,
  visionFlashSq: null,
  visionFlashOk: false,

  // Eval swing graph history (cp from White's perspective after each ply)
  evalHistory: [0],

  // Saved game replay state
  replayGame: null,
  replayStep: 0,

  // Engine mode: 'local' (instant 2050) | 'stockfish' (3600+ WASM if present)
  engineMode: 'local',

  // Pillar 3 & 4: Adaptive Sparring AI + per-match shown doubt nudges
  adaptiveAi: true,
  shownNudges: new Set(),

  // Last coach message (for repeat-last button)
  lastCoachPayload: null,

  // Hands-free voice-only chess mode
  handsFree: false
};

// DOM references
const $ = id => document.getElementById(id);
const els = {
  board: $('chessboard'),
  arrowOverlay: $('arrowOverlay'),
  leftTitle: $('leftTitle'),
  leftBadge: $('leftBadge'),
  leftBody: $('leftBody'),
  coachKicker: $('coachKicker'),
  coachHeadline: $('coachHeadline'),
  coachText: $('coachText'),
  coachExtra: $('coachExtra'),
  gradePill: $('gradePill'),
  moveList: $('moveList'),
  turnIndicator: $('turnIndicator'),
  evalFillWhite: $('evalFillWhite'),
  evalText: $('evalText'),
  topPlayerName: $('topPlayerName'),
  bottomPlayerName: $('bottomPlayerName'),
  topCaptured: $('topCaptured'),
  bottomCaptured: $('bottomCaptured'),
  topMatChip: $('topMatChip'),
  bottomMatChip: $('bottomMatChip'),
  eloDisplay: $('eloDisplay'),
  rankDisplay: $('rankDisplay'),
  meterSideLabel: $('meterSideLabel'),
  promoModal: $('promoModal'),
  promoChoices: $('promoChoices'),
  principlesModal: $('principlesModal'),
  principlesGrid: $('principlesGrid'),
  archiveModal: $('archiveModal'),
  archiveBtn: $('archiveBtn'),
  closeArchiveBtn: $('closeArchiveBtn'),
  savedGamesList: $('savedGamesList'),
  archiveCount: $('archiveCount'),
  installBtn: $('installBtn'),
  toast: $('toast'),
  undoBtn: $('undoBtn'),
  analyzeBtn: $('analyzeBtn'),
  hintBtn: $('hintBtn'),
  flipBtn: $('flipBtn'),
  resetBtn: $('resetBtn'),
  toggleControl: $('toggleControl'),
  toggleCenter: $('toggleCenter'),
  toggleHanging: $('toggleHanging'),
  themeBtn: $('themeBtn'),
  soundBtn: $('soundBtn'),
  voiceToggleBtn: $('voiceToggleBtn'),
  voiceSettingsBtn: $('voiceSettingsBtn'),
  voiceSettingsPanel: $('voiceSettingsPanel'),
  voiceSelect: $('voiceSelect'),
  voiceRate: $('voiceRate'),
  voiceRateVal: $('voiceRateVal'),
  voiceTestBtn: $('voiceTestBtn'),
  voiceReplayBtn: $('voiceReplayBtn'),
  voiceSupportNote: $('voiceSupportNote'),
  askCoachForm: $('askCoachForm'),
  askCoachInput: $('askCoachInput'),
  micBtn: $('micBtn'),
  handsFreeBtn: $('handsFreeBtn'),
  dictStatsLabel: $('dictStatsLabel'),
  evalGraphBox: $('evalGraphBox'),
  evalGraphSvg: $('evalGraphSvg'),
  evalGraphLabel: $('evalGraphLabel'),
  visionInlineHud: $('visionInlineHud'),
  vihKicker: $('vihKicker'),
  vihTarget: $('vihTarget'),
  vihScore: $('vihScore'),
  vihStreak: $('vihStreak'),
  vihTimer: $('vihTimer'),
  vihActions: $('vihActions'),
  modeInlineHud: $('modeInlineHud')
};

function init() {
  document.body.dataset.theme = state.profile.theme || 'maple';
  sound.muted = !!state.profile.muted;
  els.soundBtn.textContent = sound.muted ? '🔇' : '🔊';

  voiceCoach.configure({
    enabled: !!state.profile.voiceEnabled,
    rate: state.profile.voiceRate || 1.0,
    voiceURI: state.profile.voiceURI || ''
  });
  voiceCoach.onVoicesChange = () => populateVoiceSelect();
  populateVoiceSelect();
  updateVoiceUI();

  if (els.dictStatsLabel) {
    const stats = getDictionaryStats();
    els.dictStatsLabel.textContent = `${stats.intents} topics · ${stats.phrases}+ phrases`;
  }

  renderPrinciplesModalContent();
  bindEvents();
  registerServiceWorker();
  updateProfileUI();

  const activeMatch = loadActiveGame();
  if (activeMatch && Array.isArray(activeMatch.ucis) && activeMatch.ucis.length > 0) {
    resumeActiveGame(activeMatch);
  } else {
    switchMode('campaign');
  }
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (els.installBtn) els.installBtn.classList.remove('hidden');
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (els.installBtn) els.installBtn.classList.add('hidden');
    showToast('Grandmaster Path installed offline!');
  });
}

function getPlayerSide() {
  if (state.mode === 'spar') return state.playerColor;
  if (state.mode === 'campaign') return CAMPAIGN_LESSONS[state.lessonIdx]?.playerColor || state.game.turn;
  if (state.mode === 'dojo') return state.activePuzzleObj?.playerColor || DOJO_PUZZLES[state.puzzleIdx]?.playerColor || state.game.turn;
  if (state.mode === 'openings') return OPENING_LAB.find(o => o.id === state.openingId)?.color || state.game.turn;
  if (state.mode === 'replay') return state.replayGame?.playerColor || state.game.turn;
  return state.game.turn;
}

function resumeActiveGame(saved) {
  state.mode = 'spar';
  state.replayGame = null;
  state.personaId = saved.personaId || 'club';
  state.playerColor = saved.playerColor || 'w';
  state.coachStrictness = saved.coachStrictness || 'all';
  state.game = new ChessGame(START_FEN);
  state.orientation = state.playerColor;
  state.lastMove = null;
  state.evalHistory = [0];
  for (const uci of saved.ucis) {
    const m = state.game.moveUci(uci);
    if (m) {
      state.lastMove = { from: m.from, to: m.to };
      state.evalHistory.push(state.game.evaluate());
    }
  }
  document.querySelectorAll('.mode-tab').forEach(btn => {
    const isActive = btn.dataset.mode === 'spar';
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
  renderLeftPanel();
  updateAll();
  setCoach({
    kicker: 'Match Resumed',
    headline: 'Picked up where you left off',
    text: `Move ${Math.ceil(state.game.fullmove)} · Playing as ${state.playerColor === 'w' ? 'White' : 'Black'}. Your match auto-saves after every move!`,
    bullets: ['Tap 💾 anytime to view Saved Games or export a PGN/JSON backup.']
  });
  if (!state.game.getGameStatus().over && state.game.turn !== state.playerColor) {
    setTimeout(triggerAiMove, 450);
  }
}

function showToast(msg, duration = 2300) {
  els.toast.textContent = msg;
  els.toast.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => els.toast.classList.add('hidden'), duration);
}

function getLevel(xp) {
  return Math.max(1, Math.floor(xp / 150) + 1);
}

function updateProfileUI() {
  els.eloDisplay.textContent = state.profile.elo;
  els.rankDisplay.textContent = getLevel(state.profile.xp);
}

function grantReward(xp, eloDelta = 0) {
  state.profile.xp += xp;
  state.profile.elo = Math.max(400, state.profile.elo + eloDelta);
  saveProfile();
  updateProfileUI();
}

function setCoach({ kicker, headline, text, bullets = [], grade = null, button = null, speak = true }) {
  els.coachKicker.textContent = kicker || '';
  els.coachHeadline.textContent = headline || '';
  els.coachText.textContent = text || '';
  state.lastCoachPayload = { headline, text, bullets };

  if (grade) {
    els.gradePill.textContent = `${grade.label} ${grade.symbol}`;
    els.gradePill.className = `grade-pill ${grade.key}`;
  } else {
    els.gradePill.className = 'grade-pill hidden';
  }

  els.coachExtra.innerHTML = '';
  for (const b of bullets) {
    const div = document.createElement('div');
    div.className = 'tip-bullet';
    div.textContent = b;
    els.coachExtra.appendChild(div);
  }
  if (button) {
    const btn = document.createElement('button');
    btn.className = 'next-lesson-btn';
    btn.textContent = button.label;
    btn.addEventListener('click', button.onClick);
    els.coachExtra.appendChild(btn);
  }

  if (speak && voiceCoach.enabled) {
    voiceCoach.speakCoach({ headline, text, bullets });
  }
}

function populateVoiceSelect() {
  if (!els.voiceSelect) return;
  if (!voiceCoach.supported) {
    els.voiceSelect.innerHTML = '<option value="">Not supported in this browser</option>';
    els.voiceSelect.disabled = true;
    els.voiceToggleBtn.disabled = true;
    els.voiceSupportNote.textContent = 'Text-to-speech is unavailable in this browser. Try Chrome on Android or desktop.';
    return;
  }
  const voices = voiceCoach.getEnglishVoices();
  els.voiceSelect.innerHTML = '';
  if (voices.length === 0) {
    els.voiceSelect.innerHTML = '<option value="">System Default Voice</option>';
    return;
  }
  voices.forEach(v => {
    const opt = document.createElement('option');
    opt.value = v.voiceURI;
    opt.textContent = `${v.name} (${v.lang})`;
    if (v.voiceURI === state.profile.voiceURI) opt.selected = true;
    els.voiceSelect.appendChild(opt);
  });
}

function updateVoiceUI() {
  if (!els.voiceToggleBtn) return;
  const on = !!state.profile.voiceEnabled;
  els.voiceToggleBtn.classList.toggle('active', on);
  els.voiceToggleBtn.textContent = on ? '🎙 On' : '🎙 Off';
  els.voiceRate.value = String(state.profile.voiceRate || 1.0);
  els.voiceRateVal.textContent = `${(state.profile.voiceRate || 1.0).toFixed(2).replace(/\.00$/, '.0')}×`;
}

function toggleVoiceCoach() {
  if (!voiceCoach.supported) {
    showToast('Voice Coach is not supported on this browser.');
    return;
  }
  state.profile.voiceEnabled = !state.profile.voiceEnabled;
  voiceCoach.configure({ enabled: state.profile.voiceEnabled });
  saveProfile();
  updateVoiceUI();
  if (state.profile.voiceEnabled) {
    showToast('Voice Coach enabled');
    if (state.lastCoachPayload) voiceCoach.speakCoach(state.lastCoachPayload, { force: true });
    else voiceCoach.speak('Voice coach ready. Control the center and watch for Checks, Captures, and Threats.', { force: true });
  } else {
    voiceCoach.stop();
    showToast('Voice Coach muted');
  }
}

function renderPrinciplesModalContent() {
  els.principlesGrid.innerHTML = '';
  for (const p of MASTERY_PRINCIPLES) {
    const card = document.createElement('div');
    card.className = 'p-card';
    card.innerHTML = `
      <div class="p-card-top">
        <span class="p-icon">${p.icon}</span>
        <span class="p-tier">${p.tier}</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      <ul>${p.rules.map(r => `<li>${r}</li>`).join('')}</ul>
    `;
    els.principlesGrid.appendChild(card);
  }
}

function bindEvents() {
  document.querySelectorAll('.mode-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.mode;
      if (m === 'principles') {
        els.principlesModal.classList.remove('hidden');
        return;
      }
      switchMode(m);
    });
  });

  $('closePrinciplesBtn').addEventListener('click', () => els.principlesModal.classList.add('hidden'));
  els.principlesModal.addEventListener('click', e => {
    if (e.target === els.principlesModal) els.principlesModal.classList.add('hidden');
  });

  els.archiveBtn.addEventListener('click', openArchiveModal);
  els.closeArchiveBtn.addEventListener('click', () => els.archiveModal.classList.add('hidden'));
  els.archiveModal.addEventListener('click', e => {
    if (e.target === els.archiveModal) els.archiveModal.classList.add('hidden');
  });

  if (els.installBtn) {
    els.installBtn.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      els.installBtn.classList.add('hidden');
    });
  }

  function buildBackupPayload() {
    return {
      version: 2,
      exportedAt: new Date().toISOString(),
      profile: state.profile,
      activeGame: loadActiveGame(),
      savedGames: loadSavedGames(),
      coachMemory: coachMemory.exportAll()
    };
  }

  function applyBackupData(data) {
    if (!data || typeof data !== 'object') throw new Error('Invalid backup');
    if (data.profile) {
      state.profile = { ...defaultProfile, ...data.profile };
      saveProfile();
      updateProfileUI();
      document.body.dataset.theme = state.profile.theme || 'maple';
    }
    if (Array.isArray(data.savedGames)) {
      localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(data.savedGames.slice(0, 50)));
    }
    if (data.activeGame) {
      localStorage.setItem(ACTIVE_GAME_KEY, JSON.stringify(data.activeGame));
    }
    if (data.coachMemory) {
      coachMemory.importAll(data.coachMemory);
    }
    renderSavedGamesList();
    renderLeftPanel();
    showToast('Progress & games restored!');
  }

  function encodeBackupCode(obj) {
    const json = JSON.stringify(obj);
    return 'GMP1:' + btoa(unescape(encodeURIComponent(json)));
  }

  function decodeBackupCode(raw) {
    const trimmed = String(raw || '').trim();
    if (trimmed.startsWith('GMP1:')) {
      const json = decodeURIComponent(escape(atob(trimmed.slice(5))));
      return JSON.parse(json);
    }
    return JSON.parse(trimmed);
  }

  const shareBtn = $('shareBackupBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const jsonText = JSON.stringify(buildBackupPayload(), null, 2);
      const filename = `gm-path-backup-${new Date().toISOString().slice(0, 10)}.json`;
      try {
        if (navigator.share) {
          const file = typeof File !== 'undefined'
            ? new File([jsonText], filename, { type: 'application/json' })
            : null;
          if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ title: 'Grandmaster Path Backup', files: [file] });
            showToast('Backup shared!');
            return;
          }
          await navigator.share({ title: 'Grandmaster Path Backup', text: encodeBackupCode(buildBackupPayload()) });
          showToast('Backup code shared!');
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
      downloadTextFile(filename, jsonText, 'application/json');
      showToast('Backup JSON downloaded (Share unavailable on this browser).');
    });
  }

  const copyBtn = $('copyBackupBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const code = encodeBackupCode(buildBackupPayload());
      try {
        await navigator.clipboard.writeText(code);
        showToast('Backup code copied! Paste in Notes / WhatsApp to save.');
      } catch {
        const inp = $('pasteBackupInput');
        if (inp) {
          inp.value = code;
          inp.select();
        }
        showToast('Code placed in box below — copy it to Notes!');
      }
    });
  }

  const pasteRestoreBtn = $('pasteRestoreBtn');
  if (pasteRestoreBtn) {
    pasteRestoreBtn.addEventListener('click', () => {
      const inp = $('pasteBackupInput');
      const raw = inp?.value.trim();
      if (!raw) {
        showToast('Paste a backup code first.');
        return;
      }
      try {
        applyBackupData(decodeBackupCode(raw));
        inp.value = '';
      } catch {
        showToast('Invalid backup code.');
      }
    });
  }

  $('exportBackupBtn').addEventListener('click', () => {
    downloadTextFile(`gm-path-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(buildBackupPayload(), null, 2), 'application/json');
    showToast('Backup JSON downloaded!');
  });

  $('importBackupInput').addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        applyBackupData(JSON.parse(String(reader.result)));
      } catch {
        showToast('Could not read backup file.');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  $('saveCurrentPgnBtn').addEventListener('click', () => {
    if (state.game.history.length === 0) {
      showToast('Play some moves first to export PGN.');
      return;
    }
    const persona = AI_PERSONAS.find(p => p.id === state.personaId) || AI_PERSONAS[1];
    const pgn = state.game.exportPGN({
      white: state.playerColor === 'w' ? 'You' : `${persona.name}`,
      black: state.playerColor === 'b' ? 'You' : `${persona.name}`
    });
    downloadTextFile(`gm-path-game-${new Date().toISOString().slice(0, 10)}.pgn`, pgn, 'application/x-chess-pgn');
    showToast('Current game exported as PGN!');
  });

  els.toggleControl.addEventListener('click', () => {
    state.showControl = !state.showControl;
    els.toggleControl.classList.toggle('active', state.showControl);
    renderBoard();
  });

  els.toggleCenter.addEventListener('click', () => {
    state.showCenter = !state.showCenter;
    els.toggleCenter.classList.toggle('active', state.showCenter);
    renderBoard();
  });

  els.toggleHanging.addEventListener('click', () => {
    state.showHanging = !state.showHanging;
    els.toggleHanging.classList.toggle('active', state.showHanging);
    renderBoard();
  });

  els.hintBtn.addEventListener('click', handleHint);
  if (els.analyzeBtn) els.analyzeBtn.addEventListener('click', handleTop3Analyze);
  els.undoBtn.addEventListener('click', handleUndo);
  els.flipBtn.addEventListener('click', () => {
    state.orientation = state.orientation === 'w' ? 'b' : 'w';
    renderBoard();
    renderPlayerBars();
  });
  els.resetBtn.addEventListener('click', handleReset);

  els.themeBtn.addEventListener('click', () => {
    const idx = THEMES.indexOf(state.profile.theme || 'maple');
    state.profile.theme = THEMES[(idx + 1) % THEMES.length];
    document.body.dataset.theme = state.profile.theme;
    saveProfile();
    showToast(`Board theme: ${state.profile.theme.toUpperCase()}`);
  });

  els.soundBtn.addEventListener('click', () => {
    sound.muted = !sound.muted;
    state.profile.muted = sound.muted;
    els.soundBtn.textContent = sound.muted ? '🔇' : '🔊';
    saveProfile();
  });

  els.voiceToggleBtn.addEventListener('click', toggleVoiceCoach);
  els.voiceSettingsBtn.addEventListener('click', () => {
    els.voiceSettingsPanel.classList.toggle('hidden');
    if (!els.voiceSettingsPanel.classList.contains('hidden')) populateVoiceSelect();
  });
  els.voiceSelect.addEventListener('change', () => {
    state.profile.voiceURI = els.voiceSelect.value;
    voiceCoach.configure({ voiceURI: state.profile.voiceURI });
    saveProfile();
  });
  els.voiceRate.addEventListener('input', () => {
    const r = parseFloat(els.voiceRate.value);
    state.profile.voiceRate = r;
    voiceCoach.configure({ rate: r });
    els.voiceRateVal.textContent = `${r.toFixed(2).replace(/\.00$/, '.0')}×`;
    saveProfile();
  });
  els.voiceTestBtn.addEventListener('click', () => {
    voiceCoach.speak('Welcome to Grandmaster Path! Control the center with e4 or d4, develop your knights, and castle early.', { force: true });
  });
  els.voiceReplayBtn.addEventListener('click', () => {
    if (state.lastCoachPayload) voiceCoach.speakCoach(state.lastCoachPayload, { force: true });
  });

  // Offline Ask Coach (text / Android Gboard offline mic / Web SpeechRecognition)
  if (els.askCoachForm) {
    els.askCoachForm.addEventListener('submit', e => {
      e.preventDefault();
      const q = els.askCoachInput.value.trim();
      if (!q) return;
      handleCoachQuestion(q);
      els.askCoachInput.value = '';
    });
  }
  document.querySelectorAll('.q-chip').forEach(chip => {
    chip.addEventListener('click', () => handleCoachQuestion(chip.dataset.q || ''));
  });
  document.querySelectorAll('.fu-chip').forEach(chip => {
    chip.addEventListener('click', () => handleCoachQuestion(chip.dataset.q || ''));
  });
  setupMicRecognition();

  document.addEventListener('keydown', e => {
    if (!els.principlesModal.classList.contains('hidden')) {
      if (e.key === 'Escape') els.principlesModal.classList.add('hidden');
      return;
    }
    if (!els.archiveModal.classList.contains('hidden')) {
      if (e.key === 'Escape') els.archiveModal.classList.add('hidden');
      return;
    }
    const key = e.key.toLowerCase();
    if (key === 'h') handleHint();
    else if (key === 'a') handleTop3Analyze();
    else if (key === 'z') handleUndo();
    else if (key === 'v') toggleVoiceCoach();
    else if (key === 'f') {
      state.orientation = state.orientation === 'w' ? 'b' : 'w';
      renderBoard();
      renderPlayerBars();
    } else if (state.mode === 'openings' && e.key === 'ArrowRight') stepOpening(1);
    else if (state.mode === 'openings' && e.key === 'ArrowLeft') stepOpening(-1);
    else if (state.mode === 'replay' && e.key === 'ArrowRight') stepReplay(1);
    else if (state.mode === 'replay' && e.key === 'ArrowLeft') stepReplay(-1);
  });
}

function clearSelection() {
  state.selectedSq = null;
  state.legalTargets = [];
}

function switchMode(mode) {
  state.mode = mode;
  state.replayGame = null;
  state.aiThinking = false;
  clearSelection();
  state.arrows = [];
  state.lastMove = null;
  resetCCTChecks();

  const ws = document.querySelector('.workspace');
  if (ws) ws.dataset.mode = mode;

  document.querySelectorAll('.mode-tab').forEach(btn => {
    const isActive = btn.dataset.mode === mode;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  if (state.visionTimerId && mode !== 'vision') {
    clearInterval(state.visionTimerId);
    state.visionTimerId = null;
    state.visionTimeLeft = 0;
  }

  if (mode === 'daily') {
    renderDailyMode();
  } else if (mode === 'campaign') {
    loadLesson(state.lessonIdx);
  } else if (mode === 'spar') {
    startSparGame();
  } else if (mode === 'dojo') {
    loadPuzzle(state.puzzleIdx);
  } else if (mode === 'openings') {
    loadOpening(state.openingId);
  } else if (mode === 'vision') {
    startVisionMode();
  }
}

function resetCCTChecks() {
  ['chkChecks', 'chkCaptures', 'chkThreats'].forEach(id => {
    const el = $(id);
    if (el) el.checked = false;
  });
}

// ======================================================
// CAMPAIGN MODE
// ======================================================
function loadLesson(idx) {
  state.lessonIdx = Math.max(0, Math.min(CAMPAIGN_LESSONS.length - 1, idx));
  const lesson = CAMPAIGN_LESSONS[state.lessonIdx];
  state.lessonStepIdx = 0;
  state.lessonComplete = false;
  state.game = new ChessGame(lesson.fen);
  state.orientation = lesson.playerColor;
  state.lastMove = null;
  state.arrows = [];
  clearSelection();
  resetCCTChecks();

  renderLeftPanel();
  updateAll();

  if (lesson.skipFirstReply && lesson.firstReply) {
    setCoach({
      kicker: `Tier ${lesson.tier} · ${lesson.principle}`,
      headline: lesson.title,
      text: lesson.brief
    });
    setTimeout(() => {
      if (state.mode !== 'campaign' || CAMPAIGN_LESSONS[state.lessonIdx].id !== lesson.id) return;
      const m = state.game.moveUci(lesson.firstReply.move);
      if (m) {
        sound.move();
        state.lastMove = { from: m.from, to: m.to };
        state.arrows = (lesson.steps[0].arrows || []).slice(0, 1);
        updateAll();
        setCoach({
          kicker: `Tier ${lesson.tier} · ${lesson.principle}`,
          headline: lesson.title,
          text: lesson.brief,
          bullets: [lesson.firstReply.explain]
        });
      }
    }, 520);
  } else {
    setCoach({
      kicker: `Tier ${lesson.tier} · ${lesson.principle}`,
      headline: lesson.title,
      text: lesson.brief,
      bullets: [`Goal: Play the move that applies "${lesson.principle}". Need a nudge? Press Hint (H).`],
      speak: false
    });
    if (voiceCoach.enabled) {
      voiceCoach.playClipOrSpeak(`./audio/lessons/${lesson.id}.mp3`, `${lesson.title}. ${lesson.brief}`);
    }
  }
}

function handleCampaignMove(from, to, promo = 'q') {
  const lesson = CAMPAIGN_LESSONS[state.lessonIdx];
  const step = lesson.steps[state.lessonStepIdx];
  if (!step || state.lessonComplete) return;

  const uciFull = from + to + (promo || '');
  const uciShort = from + to;
  const accepted = step.accepts.includes(uciFull) || step.accepts.includes(uciShort);

  if (!accepted) {
    // Check legality first
    const testGame = state.game.clone();
    const legalTry = testGame.makeMove(from, to, promo);
    if (!legalTry) return;

    sound.mistake();
    coachMemory.recordLessonMiss(lesson.id);
    state.arrows = step.arrows || [];
    setCoach({
      kicker: `Not quite · ${lesson.principle}`,
      headline: `Try another move instead of ${legalTry.san}`,
      text: step.hint,
      bullets: [lesson.takeaway],
      grade: { label: 'Retry', key: 'mistake', symbol: '↺' }
    });
    clearSelection();
    renderBoard();
    return;
  }

  const move = state.game.makeMove(from, to, promo);
  if (!move) return;
  playMoveSound(move);
  state.lastMove = { from: move.from, to: move.to };
  state.evalHistory.push(state.game.evaluate());
  state.arrows = [];
  clearSelection();
  resetCCTChecks();
  updateAll();

  const isLastStep = state.lessonStepIdx >= lesson.steps.length - 1;
  if (isLastStep) {
    state.lessonComplete = true;
    const firstTime = !state.profile.completedLessons.includes(lesson.id);
    if (firstTime) {
      state.profile.completedLessons.push(lesson.id);
      grantReward(lesson.xp, 22);
    }
    markDailyProgress('lesson');
    sound.success();
    showToast(firstTime ? `Lesson Mastered! +${lesson.xp} XP, +22 Elo` : 'Lesson Mastered!');

    const hasNext = state.lessonIdx < CAMPAIGN_LESSONS.length - 1;
    setCoach({
      kicker: `Lesson Mastered ★`,
      headline: `${move.san} — Principle Applied!`,
      text: step.explain,
      bullets: [`Key Takeaway: ${lesson.takeaway}`],
      grade: { label: 'Mastered', key: 'best', symbol: '★' },
      button: hasNext
        ? { label: 'Next Lesson →', onClick: () => loadLesson(state.lessonIdx + 1) }
        : { label: 'Enter Tactical Dojo ⚡', onClick: () => switchMode('dojo') }
    });
    renderLeftPanel();
  } else {
    state.lessonStepIdx++;
    setCoach({
      kicker: `Step ${state.lessonStepIdx} Complete`,
      headline: `${move.san} — Great move!`,
      text: step.explain,
      grade: { label: 'Best', key: 'best', symbol: '★' }
    });
    if (step.reply) {
      setTimeout(() => {
        if (state.mode !== 'campaign' || CAMPAIGN_LESSONS[state.lessonIdx].id !== lesson.id) return;
        const rm = state.game.moveUci(step.reply);
        if (rm) {
          playMoveSound(rm);
          state.lastMove = { from: rm.from, to: rm.to };
          updateAll();
          setCoach({
            kicker: `Your Turn · Step ${state.lessonStepIdx + 1}/${lesson.steps.length}`,
            headline: `Opponent replied ${rm.san}`,
            text: step.replyExplain || 'Now continue the plan!'
          });
        }
      }, 620);
    }
  }
}

// ======================================================
// DOJO MODE (554 Verified Puzzles + My Blunders + Interactive Mate in 2!)
// ======================================================
function loadPuzzle(idx, customPuzzle = null) {
  const all = getAllDojoPuzzles();
  const puz = customPuzzle || all[(idx + all.length) % all.length] || DOJO_PUZZLES[0];
  state.puzzleIdx = customPuzzle ? Math.max(0, all.findIndex(p => p.id === puz.id)) : ((idx + all.length) % all.length);
  state.activePuzzleObj = puz;
  state.puzzleSolvedCurrent = false;
  state.dojoAwaitFinish = false;
  state.game = new ChessGame(puz.fen);
  state.orientation = puz.playerColor;
  state.lastMove = null;
  state.arrows = [];
  clearSelection();
  resetCCTChecks();
  renderLeftPanel();
  updateAll();

  setCoach({
    kicker: `Tactical Dojo · ${puz.theme} (${puz.difficulty} Elo)`,
    headline: puz.title,
    text: puz.isBlunder
      ? puz.hint
      : `Apply CCT (Checks → Captures → Threats). Find the decisive winning move for ${puz.playerColor === 'w' ? 'White' : 'Black'}!`,
    bullets: [`Current streak: ${state.profile.streak} 🔥`]
  });
}

function handleDojoMove(from, to, promo = 'q') {
  const puz = state.activePuzzleObj || getAllDojoPuzzles()[state.puzzleIdx];
  if (!puz || state.puzzleSolvedCurrent) return;
  const uciFull = from + to + (promo || '');
  const uciShort = from + to;

  // Step 2 of interactive Mate-in-2: player delivers the finishing checkmate!
  if (state.dojoAwaitFinish) {
    const test = state.game.clone();
    const mv = test.makeMove(from, to, promo);
    if (!mv) return;
    if (test.getGameStatus().reason !== 'checkmate') {
      sound.mistake();
      coachMemory.recordThemeResult(puz.theme, false);
      setCoach({
        kicker: 'Almost There — Finish Mate!',
        headline: `${mv.san} isn't checkmate`,
        text: 'One move finishes the game! Check every legal CHECK first (CCT).',
        grade: { label: 'Retry', key: 'mistake', symbol: '↺' }
      });
      clearSelection();
      renderBoard();
      return;
    }
    const played = state.game.makeMove(from, to, promo);
    playMoveSound(played);
    state.lastMove = { from: played.from, to: played.to };
    state.dojoAwaitFinish = false;
    completeDojoPuzzle(puz, played);
    return;
  }

  const test = state.game.clone();
  const legalTry = test.makeMove(from, to, promo);
  if (!legalTry) return;

  if (!puz.accepts.includes(uciFull) && !puz.accepts.includes(uciShort)) {
    sound.mistake();
    state.profile.streak = 0;
    if (puz.isBlunder) coachMemory.reviewBlunder(puz.id, false);
    else coachMemory.recordThemeResult(puz.theme, false, puz.difficulty || 1000);
    saveProfile();
    setCoach({
      kicker: `Tactical Dojo · Missed`,
      headline: `${legalTry.san} isn't the sharpest move`,
      text: puz.hint,
      grade: { label: 'Try Again', key: 'mistake', symbol: '?' }
    });
    clearSelection();
    renderBoard();
    return;
  }

  const move = state.game.makeMove(from, to, promo);
  playMoveSound(move);
  state.lastMove = { from: move.from, to: move.to };

  // Interactive Mate-in-2 continuation: auto-play the opponent's best defense so user finishes "#"!!
  if (puz.theme === 'Mate in 2' && state.game.getGameStatus().reason !== 'checkmate') {
    state.dojoAwaitFinish = true;
    clearSelection();
    updateAll();
    setCoach({
      kicker: 'Move 1 Correct! · Mate in 1 Left',
      headline: `${move.san} — Forced mate locked in!`,
      text: 'Watch the opponent\'s defense, then deliver the final checkmate!',
      grade: { label: 'Great!', key: 'best', symbol: '!' }
    });
    setTimeout(() => {
      if (state.mode !== 'dojo' || !state.dojoAwaitFinish || state.activePuzzleObj?.id !== puz.id) return;
      const replies = state.game.getLegalMoves(state.game.turn);
      if (replies.length > 0) {
        const pick = state.game.getBestMove(1, 0, 200);
        const replyMove = pick ? pick.move : replies[0];
        const rm = state.game.makeMove(replyMove.from, replyMove.to, replyMove.promotion || 'q');
        if (rm) {
          playMoveSound(rm);
          state.lastMove = { from: rm.from, to: rm.to };
          updateAll();
          setCoach({
            kicker: 'Final Move · Deliver Checkmate!',
            headline: `Opponent played ${rm.san}`,
            text: 'Now deliver CHECKMATE in 1 move!'
          });
        }
      }
    }, 520);
    return;
  }

  completeDojoPuzzle(puz, move);
}

function completeDojoPuzzle(puz, move) {
  state.puzzleSolvedCurrent = true;
  state.profile.streak++;
  let srNote = '';
  if (puz.isBlunder) {
    const sr = coachMemory.reviewBlunder(puz.id, true);
    if (sr.mastered) {
      removeBlunderById(puz.id);
      grantReward(100, 22);
      srNote = 'Mastered forever! Cleared from My Blunders.';
      showToast('Blunder Mastered Forever! +100 XP');
    } else {
      grantReward(60, 12);
      srNote = `Spaced review scheduled in ${sr.nextDays} day${sr.nextDays === 1 ? '' : 's'} (stage ${sr.stage}/3) so it truly sticks!`;
      showToast(`Nice fix! Re-check in ${sr.nextDays}d`);
    }
  } else {
    coachMemory.recordThemeResult(puz.theme, true, puz.difficulty || 1000);
    const firstTime = !state.profile.solvedPuzzles.includes(puz.id);
    if (firstTime) {
      state.profile.solvedPuzzles.push(puz.id);
      grantReward(puz.theme === 'Mate in 2' ? 85 : 65, 18);
    } else {
      saveProfile();
    }
  }
  markDailyProgress('puzzle');
  sound.success();
  updateAll();
  renderLeftPanel();
  setCoach({
    kicker: `Solved! Streak ${state.profile.streak} 🔥`,
    headline: `${move.san} — Lethal tactic!`,
    text: puz.explain,
    bullets: srNote ? [srNote] : [],
    grade: { label: 'Brilliant', key: 'best', symbol: '!' },
    button: { label: 'Next Puzzle →', onClick: () => loadPuzzle(state.puzzleIdx + 1) }
  });
}

// ======================================================
// COACHED SPARRING MODE
// ======================================================
function startSparGame() {
  state.replayGame = null;
  state.game = attachOpeningBook(new ChessGame(START_FEN));
  state.orientation = state.playerColor;
  state.lastMove = null;
  state.arrows = [];
  state.aiThinking = false;
  state.evalHistory = [0];
  state.shownNudges = new Set();
  clearActiveGame();
  clearSelection();
  resetCCTChecks();
  renderLeftPanel();
  updateAll();

  const persona = AI_PERSONAS.find(p => p.id === state.personaId) || AI_PERSONAS[1];
  const topCause = coachMemory.getTopRootCause();
  const focusNote = (state.adaptiveAi && topCause)
    ? `🎯 Adaptive AI is gently testing your #1 habit: ${topCause.label}.`
    : 'Opening checklist: 1. Center pawns → 2. Knights & Bishops → 3. Castle early!';
  setCoach({
    kicker: `Coached Match · vs ${persona.name} (${persona.elo})`,
    headline: `Playing as ${state.playerColor === 'w' ? 'White' : 'Black'}`,
    text: 'Every move you play will be graded and explained through Grandmaster principles. Toggle X-Ray Control or Danger Radar anytime!',
    bullets: [focusNote]
  });

  if (state.playerColor === 'b') {
    setTimeout(triggerAiMove, 500);
  }
}

function startEndgameDrill(drill) {
  state.mode = 'spar';
  state.replayGame = null;
  state.playerColor = drill.playerColor || 'w';
  state.game = new ChessGame(drill.fen);
  state.orientation = state.playerColor;
  state.lastMove = null;
  state.arrows = [];
  state.aiThinking = false;
  state.evalHistory = [state.game.evaluate()];
  clearActiveGame();
  clearSelection();
  resetCCTChecks();
  document.querySelectorAll('.mode-tab').forEach(btn => {
    const isActive = btn.dataset.mode === 'spar';
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
  const ws = document.querySelector('.workspace');
  if (ws) ws.dataset.mode = 'spar';
  renderLeftPanel();
  updateAll();
  setCoach({
    kicker: `Endgame Drill · ${drill.name}`,
    headline: `Convert this win!`,
    text: drill.goal,
    bullets: ['Play all the way to CHECKMATE against the AI (or Stockfish 19 if selected)!']
  });
}

async function handleSparMove(from, to, promo = 'q') {
  if (state.aiThinking || state.game.turn !== state.playerColor) return;
  const preGame = state.game.clone();
  const preFen = preGame.toFen();

  // Compute best move BEFORE player moves (uses Stockfish 19 when enabled, else local fast engine!)
  let bestEntry = null;
  let usingSF = false;
  if (state.engineMode === 'stockfish' && (await stockfish.probe())) {
    const sfPre = await stockfish.analyzePosition(preGame, { multiPv: 1, depth: 10, moveTimeMs: 320, skillLevel: 20 });
    if (sfPre.engine === 'stockfish' && sfPre.lines[0]) {
      const l = sfPre.lines[0];
      const leg = preGame.getLegalMoves(preGame.turn);
      const mv = leg.find(m => (m.from + m.to + (m.promotion || '')) === l.uci);
      if (mv) { bestEntry = { move: mv, score: l.scoreCp }; usingSF = true; }
    }
  }
  if (!bestEntry) {
    const ranked = preGame.searchMoves(2, 3);
    bestEntry = ranked[0] || null;
  }

  const move = state.game.makeMove(from, to, promo);
  if (!move) return;

  playMoveSound(move);
  state.lastMove = { from: move.from, to: move.to };
  state.evalHistory.push(state.game.evaluate());
  state.arrows = [];
  clearSelection();
  resetCCTChecks();

  // Evaluate played move score from player's perspective
  let grade = null;
  let cpLoss = 0;
  if (bestEntry) {
    const colorSign = move.color === 'w' ? 1 : -1;
    const isBest = (bestEntry.move.from === move.from && bestEntry.move.to === move.to &&
                    (bestEntry.move.promotion || null) === (move.promotion || null));
    let playedScore = state.game.evaluate() * colorSign;
    if (!isBest) {
      if (usingSF) {
        const sfPost = await stockfish.analyzePosition(state.game, { multiPv: 1, depth: 9, moveTimeMs: 220, skillLevel: 20 });
        if (sfPost.engine === 'stockfish' && sfPost.lines[0]) playedScore = -sfPost.lines[0].scoreCp;
      } else {
        const postBest = state.game.searchMoves(1, 1);
        if (postBest.length > 0) playedScore = -postBest[0].score;
      }
    }
    cpLoss = isBest ? 0 : Math.max(0, bestEntry.score - playedScore);
    grade = gradeMove(cpLoss, isBest);

    if (!isBest && cpLoss >= 55 && state.coachStrictness !== 'off') {
      state.arrows = [{ from: bestEntry.move.from, to: bestEntry.move.to, color: 'gold' }];
    }
    // Pillar 2: Auto-classify root cause + save to "🔥 My Blunders" Dojo Bank!
    if (!isBest && cpLoss >= 140) {
      const cause = classifyBlunder(preGame, state.game, move, bestEntry.move, cpLoss);
      coachMemory.recordBlunderCause(cause);
      const bestSan = preGame.formatSAN(bestEntry.move);
      const bestUci = bestEntry.move.from + bestEntry.move.to + (bestEntry.move.promotion || '');
      saveBlunderPuzzle(preFen, move.color, move.san, bestSan, bestUci, cpLoss);
    }
  }

  const tips = state.game.explainMove(preGame, move, { cpLoss });
  if (grade && cpLoss >= 55 && bestEntry && state.coachStrictness !== 'off') {
    const preSan = preGame.formatSAN(bestEntry.move);
    const causeTag = cpLoss >= 140 ? ` · ${getRootCauseMeta(classifyBlunder(preGame, state.game, move, bestEntry.move, cpLoss)).label}` : '';
    tips.unshift(`Stronger option: ${preSan} (gold arrow) saved ~${(cpLoss / 100).toFixed(1)} pawns${causeTag}.`);
  }

  updateAll();
  saveActiveGame();

  const status = state.game.getGameStatus();
  if (status.over) {
    handleSparGameOver(status);
    return;
  }

  const shouldShowCoach =
    state.coachStrictness === 'all' ||
    (state.coachStrictness === 'mistakes' && cpLoss >= 80);

  if (shouldShowCoach) {
    setCoach({
      kicker: `Move ${Math.ceil(preGame.fullmove)} · ${grade ? grade.label : 'Analysis'}${usingSF ? ' · Stockfish' : ''}`,
      headline: `You played ${move.san}`,
      text: tips[0] || '',
      bullets: tips.slice(1),
      grade: grade || null
    });
  }

  setTimeout(triggerAiMove, 440);
}

function triggerAiMove() {
  if (state.mode !== 'spar') return;
  const status = state.game.getGameStatus();
  if (status.over) {
    handleSparGameOver(status);
    return;
  }
  const persona = AI_PERSONAS.find(p => p.id === state.personaId) || AI_PERSONAS[1];
  state.aiThinking = true;
  els.turnIndicator.textContent = `${persona.name} thinking…`;

  setTimeout(async () => {
    if (state.mode !== 'spar') { state.aiThinking = false; return; }
    attachOpeningBook(state.game);
    let pick = null;
    const bookMove = state.game.lookupBookMove && state.game.lookupBookMove();
    if (bookMove) {
      pick = { move: bookMove, score: 0, book: true };
    } else if (state.engineMode === 'stockfish' && (await stockfish.probe())) {
      const skill = persona.id === 'novice' ? 4 : persona.id === 'club' ? 9 : persona.id === 'tactician' ? 14 : 20;
      const sfRes = await stockfish.analyzePosition(state.game, { multiPv: 1, depth: 12, moveTimeMs: persona.timeMs || 850, skillLevel: skill });
      if (sfRes.engine === 'stockfish' && sfRes.lines[0]) {
        const l = sfRes.lines[0];
        const legal = state.game.getLegalMoves(state.game.turn);
        const mv = legal.find(x => (x.from + x.to + (x.promotion || '')) === l.uci);
        if (mv) pick = { move: mv, score: l.scoreCp };
      }
    }
    if (state.adaptiveAi && !bookMove && state.game.fullmove <= 10) {
      // Pillar 4: Gently bias early moves toward testing the player's top weakness
      const cause = coachMemory.getTopRootCause();
      if (cause && (cause.key === 'early_queen' || cause.key === 'hanging_piece' || cause.key === 'delayed_castle')) {
        const sharper = state.game.searchMoves(persona.depth, 3, 450);
        if (sharper.length >= 2) {
          const checkMove = sharper.find(s => s.move.captured || s.move.piece === 'n' || s.move.piece === 'b');
          if (checkMove) pick = checkMove;
        }
      }
    }
    if (!pick) {
      pick = state.game.getBestMove(persona.depth, persona.randomness, persona.timeMs || 850);
    }
    if (pick) {
      const m = state.game.makeMove(pick.move.from, pick.move.to, pick.move.promotion || 'q');
      if (m) {
        playMoveSound(m);
        state.lastMove = { from: m.from, to: m.to };
        state.evalHistory.push(state.game.evaluate());
        if (voiceCoach.enabled || state.handsFree) {
          voiceCoach.speak(`${persona.name} plays ${m.san}`, { force: true });
        }
      }
    }
    state.aiThinking = false;
    updateAll();
    saveActiveGame();
    const afterStatus = state.game.getGameStatus();
    if (afterStatus.over) {
      handleSparGameOver(afterStatus);
    } else if (state.coachStrictness !== 'off') {
      // Pillar 3: Check if a past doubt is live right now & whisper a gentle reminder!
      const nudge = coachMemory.getLiveDoubtNudge(state.game, state.playerColor, state.shownNudges);
      if (nudge) {
        setCoach({
          kicker: '💡 Reminder From Your Past Doubts',
          headline: 'Good moment to apply what you asked!',
          text: nudge
        });
      }
    }
  }, 160);
}

function handleSparGameOver(status) {
  saveGameToArchive(status);
  markDailyProgress('match');
  clearActiveGame();
  let headline = 'Draw!';
  let text = `Game ended by ${status.reason}. Review your move sheet to spot turning points!`;
  let grade = { label: 'Draw', key: 'good', symbol: '½' };
  if (status.result === state.playerColor) {
    headline = 'Victory! Checkmate!';
    text = 'You converted your strategy into a decisive win!';
    grade = { label: 'Victory', key: 'best', symbol: '♛' };
    grantReward(120, 30);
    sound.success();
  } else if (status.result !== 'draw') {
    headline = 'Checkmate — Good Battle!';
    text = 'Every loss builds grandmaster pattern recognition. Start a rematch or undo to try a different plan!';
    grade = { label: 'Defeat', key: 'blunder', symbol: '↺' };
    grantReward(25, -8);
  }
  setCoach({
    kicker: 'Match Complete',
    headline,
    text,
    grade,
    button: { label: 'Play Rematch', onClick: () => startSparGame() }
  });
}

// ======================================================
// OPENING LAB
// ======================================================
function loadOpening(openingId) {
  state.openingId = openingId;
  state.openingStep = 0;
  state.openingQuizMistakes = 0;
  const op = OPENING_LAB.find(o => o.id === openingId) || OPENING_LAB[0];
  state.game = new ChessGame(START_FEN);
  state.orientation = op.color;
  state.lastMove = null;
  state.arrows = [];
  clearSelection();
  renderLeftPanel();
  updateAll();

  if (state.openingQuiz) {
    setCoach({
      kicker: `Opening Quiz · ${op.name}`,
      headline: `Play ${op.color === 'w' ? 'White' : 'Black'}'s moves from memory!`,
      text: op.plan,
      bullets: ['No preview arrow in Quiz Mode! Tap Hint if you get stuck.'],
      speak: false
    });
    if (op.color === 'b') {
      setTimeout(() => autoPlayOpeningOpponent(op), 500);
    }
    return;
  }

  const nextUci = op.moves[0]?.uci;
  if (nextUci) {
    state.arrows = [{ from: nextUci.slice(0, 2), to: nextUci.slice(2, 4), color: 'gold' }];
    renderArrows();
  }
  setCoach({
    kicker: `Opening Lab · ECO ${op.eco}`,
    headline: op.name,
    text: op.plan,
    bullets: [`Use ← / → keys or buttons to step through all ${op.moves.length} key moves.`],
    speak: false
  });
  if (voiceCoach.enabled) {
    voiceCoach.playClipOrSpeak(`./audio/openings/${op.id}.mp3`, `${op.name}. ${op.plan}`);
  }
}

function autoPlayOpeningOpponent(op) {
  if (state.mode !== 'openings' || !state.openingQuiz) return;
  const stepObj = op.moves[state.openingStep];
  if (!stepObj || state.game.turn === op.color) return;
  const m = state.game.moveUci(stepObj.uci);
  if (m) {
    playMoveSound(m);
    state.lastMove = { from: m.from, to: m.to };
    state.openingStep++;
    updateAll();
    renderLeftPanel();
    if (state.openingStep >= op.moves.length) {
      finishOpeningQuiz(op);
    } else {
      setCoach({
        kicker: `Opening Quiz · ${op.name}`,
        headline: `Opponent played ${m.san}`,
        text: `Your turn (${state.openingStep + 1}/${op.moves.length}) — play the repertoire move!`
      });
    }
  }
}

function handleOpeningQuizMove(from, to, promo = 'q') {
  const op = OPENING_LAB.find(o => o.id === state.openingId);
  if (!op) return;
  const expected = op.moves[state.openingStep];
  if (!expected) return;
  const uciShort = from + to;
  const uciFull = from + to + (promo || '');
  if (uciShort !== expected.uci && uciFull !== expected.uci) {
    const test = state.game.clone();
    const tryMv = test.makeMove(from, to, promo);
    if (!tryMv) return;
    state.openingQuizMistakes++;
    coachMemory.recordThemeResult('Opening', false, 1100);
    sound.mistake();
    state.arrows = [{ from: expected.uci.slice(0, 2), to: expected.uci.slice(2, 4), color: 'gold' }];
    renderArrows();
    setCoach({
      kicker: `Quiz Deviation · ${op.name}`,
      headline: `Try another move instead of ${tryMv.san}`,
      text: expected.note,
      grade: { label: 'Hint', key: 'mistake', symbol: '↺' }
    });
    clearSelection();
    renderBoard();
    return;
  }
  const m = state.game.makeMove(from, to, promo);
  if (!m) return;
  playMoveSound(m);
  state.lastMove = { from: m.from, to: m.to };
  state.arrows = [];
  state.openingStep++;
  clearSelection();
  updateAll();
  renderLeftPanel();

  if (state.openingStep >= op.moves.length) {
    finishOpeningQuiz(op);
  } else {
    setCoach({
      kicker: `Correct! (${state.openingStep}/${op.moves.length})`,
      headline: `${m.san} — Right on theory!`,
      text: expected.note,
      grade: { label: 'Theory', key: 'best', symbol: '✓' }
    });
    setTimeout(() => autoPlayOpeningOpponent(op), 560);
  }
}

function finishOpeningQuiz(op) {
  sound.success();
  markDailyProgress('opening');
  if (state.openingQuizMistakes === 0) coachMemory.recordThemeResult('Opening', true, 1150);
  const xp = state.openingQuizMistakes === 0 ? 75 : 40;
  grantReward(xp, state.openingQuizMistakes === 0 ? 15 : 8);
  setCoach({
    kicker: `Opening Quiz Mastered ★`,
    headline: `${op.name} Complete!`,
    text: state.openingQuizMistakes === 0
      ? `Flawless recall with ZERO mistakes! +${xp} XP earned.`
      : `Finished with ${state.openingQuizMistakes} mistake(s). Replay once more to lock it into memory!`,
    grade: { label: 'Mastered', key: 'best', symbol: '★' },
    button: { label: 'Practice Again', onClick: () => loadOpening(op.id) }
  });
}

// ======================================================
// DAILY 15-MINUTE GUIDED WORKOUT
// ======================================================
function renderDailyMode() {
  ensureDailyState();
  state.game = new ChessGame(START_FEN);
  state.orientation = 'w';
  state.arrows = [];
  state.lastMove = null;
  clearSelection();
  renderLeftPanel();
  updateAll();
  const d = state.profile.daily;
  const doneCount = (d.lessonDone ? 1 : 0) + (d.puzzles >= 5 ? 1 : 0) + (d.openingDone ? 1 : 0) + (d.matchDone ? 1 : 0);
  setCoach({
    kicker: `Daily Workout · Streak ${state.profile.dailyStreak || 0} 🔥`,
    headline: doneCount === 4 ? 'Today\'s Workout Complete!' : `${doneCount} / 4 daily goals complete`,
    text: 'Consistent 15-minute daily practice beats marathon cramming. Complete all 4 steps to claim +100 bonus XP!',
    bullets: ['Steps: 1 Campaign Lesson → 5 Dojo Puzzles → 1 Opening Quiz → 1 Coached Match.']
  });
}

// ======================================================
// VISUALIZATION / COORDINATE TRAINER
// ======================================================
function pickRandomVisionSquare() {
  const f = FILES[Math.floor(Math.random() * 8)];
  const r = RANKS[Math.floor(Math.random() * 8)];
  state.visionTargetSq = f + r;
}

function startVisionMode() {
  state.game = new ChessGame(START_FEN);
  state.orientation = 'w';
  state.arrows = [];
  state.lastMove = null;
  state.visionScore = 0;
  state.visionStreak = 0;
  state.visionFlashSq = null;
  if (!state.visionTargetSq) pickRandomVisionSquare();
  clearSelection();
  renderLeftPanel();
  updateAll();
  setCoach({
    kicker: 'Visualization Trainer',
    headline: state.visionSubMode === 'coord' ? `Tap square ${state.visionTargetSq.toUpperCase()}!` : `Is ${state.visionTargetSq.toUpperCase()} Light or Dark?`,
    text: 'Fast coordinate & square-color recognition is a real grandmaster superpower — it unlocks faster calculation and voice-only chess!'
  });
}

function startVisionSprint() {
  if (state.visionTimerId) clearInterval(state.visionTimerId);
  state.visionScore = 0;
  state.visionStreak = 0;
  state.visionTimeLeft = 30;
  pickRandomVisionSquare();
  renderLeftPanel();
  renderBoard();
  state.visionTimerId = setInterval(() => {
    state.visionTimeLeft--;
    if (state.visionTimeLeft <= 0) {
      clearInterval(state.visionTimerId);
      state.visionTimerId = null;
      state.visionTimeLeft = 0;
      if (state.visionScore > (state.profile.visionBest || 0)) {
        state.profile.visionBest = state.visionScore;
        grantReward(45, 5);
        sound.success();
        showToast(`New Vision Best: ${state.visionScore}!`);
      } else {
        sound.check();
        showToast(`Time! Score: ${state.visionScore}`);
      }
    }
    renderLeftPanel();
    renderVisionInlineHud();
  }, 1000);
}

function answerVisionSquare(sqName) {
  const ok = sqName === state.visionTargetSq;
  state.visionFlashSq = sqName;
  state.visionFlashOk = ok;
  if (ok) {
    state.visionScore++;
    state.visionStreak++;
    sound.move();
    if (state.visionScore > (state.profile.visionBest || 0) && state.visionTimeLeft === 0) {
      state.profile.visionBest = state.visionScore;
      saveProfile();
    }
    pickRandomVisionSquare();
    setCoach({
      kicker: `Vision Streak ${state.visionStreak} 🔥`,
      headline: `Nice! Now find ${state.visionTargetSq.toUpperCase()}`,
      text: `Score: ${state.visionScore} · Best: ${state.profile.visionBest || 0}`,
      speak: false
    });
  } else {
    state.visionStreak = 0;
    sound.mistake();
    setCoach({
      kicker: 'Missed!',
      headline: `That was ${sqName.toUpperCase()} — find ${state.visionTargetSq.toUpperCase()}`,
      text: 'Files go a→h left to right; ranks go 1→8 bottom to top.',
      speak: false
    });
  }
  renderLeftPanel();
  renderBoard();
  renderVisionInlineHud();
  setTimeout(() => {
    state.visionFlashSq = null;
    if (state.mode === 'vision') renderBoard();
  }, 320);
}

function answerVisionColor(choice) {
  const { r, c } = sqToCoord(state.visionTargetSq);
  const actual = (r + c) % 2 === 0 ? 'light' : 'dark';
  const ok = choice === actual;
  if (ok) {
    state.visionScore++;
    state.visionStreak++;
    sound.move();
  } else {
    state.visionStreak = 0;
    sound.mistake();
  }
  const prev = state.visionTargetSq.toUpperCase();
  pickRandomVisionSquare();
  setCoach({
    kicker: ok ? `Correct! Streak ${state.visionStreak} 🔥` : 'Oops!',
    headline: `${prev} is ${actual.toUpperCase()} — Next: ${state.visionTargetSq.toUpperCase()}?`,
    text: 'Rule: a1 is dark (sum of file+rank index is odd = dark, even = light).',
    speak: false
  });
  renderLeftPanel();
  renderVisionInlineHud();
}

function stepOpening(delta) {
  const op = OPENING_LAB.find(o => o.id === state.openingId);
  if (!op) return;
  const target = Math.max(0, Math.min(op.moves.length, state.openingStep + delta));
  state.openingStep = target;
  state.game = new ChessGame(START_FEN);
  state.lastMove = null;
  for (let i = 0; i < target; i++) {
    const m = state.game.moveUci(op.moves[i].uci);
    if (m && i === target - 1) {
      state.lastMove = { from: m.from, to: m.to };
      if (delta > 0) playMoveSound(m);
    }
  }
  state.arrows = [];
  const next = op.moves[target];
  if (next) {
    state.arrows = [{ from: next.uci.slice(0, 2), to: next.uci.slice(2, 4), color: 'gold' }];
  }
  updateAll();
  renderLeftPanel();

  if (target === 0) {
    setCoach({
      kicker: `Opening Lab · ECO ${op.eco}`,
      headline: op.name,
      text: op.plan,
      bullets: ['Press "Next Move →" to begin the plan.']
    });
  } else {
    const cur = op.moves[target - 1];
    const san = state.game.history[target - 1]?.san || cur.uci;
    setCoach({
      kicker: `${op.name} · Move ${target} / ${op.moves.length}`,
      headline: `${san} — Strategic Idea`,
      text: cur.note,
      bullets: [target < op.moves.length ? 'Gold arrow previews the next classical reply.' : 'Line complete! Try another opening or practice it in Coached Match.']
    });
  }
}

// ======================================================
// SHARED ACTIONS
// ======================================================
async function handleTop3Analyze() {
  if (state.game.getGameStatus().over) return;
  if (els.analyzeBtn) {
    els.analyzeBtn.disabled = true;
    els.analyzeBtn.textContent = 'Analyzing…';
  }
  const useSF = state.engineMode === 'stockfish' || (await stockfish.probe());
  const res = await stockfish.analyzePosition(state.game, {
    multiPv: 3,
    depth: useSF ? 13 : 3,
    moveTimeMs: 800,
    skillLevel: 20
  });
  if (els.analyzeBtn) {
    els.analyzeBtn.disabled = false;
    els.analyzeBtn.textContent = '📊 Top-3';
  }
  if (!res || res.lines.length === 0) return;

  const arrowColors = ['green', 'gold', 'blue'];
  state.arrows = res.lines.slice(0, 3).map((l, i) => ({
    from: l.from, to: l.to, color: arrowColors[i] || 'gold'
  }));
  renderArrows();

  const fmtScore = l => {
    if (l.mate !== null && l.mate !== undefined) return `M${Math.abs(l.mate)}`;
    const p = (l.scoreCp / 100).toFixed(2);
    return l.scoreCp >= 0 ? `+${p}` : p;
  };
  const labels = ['#1 Green', '#2 Gold', '#3 Blue'];
  const bullets = res.lines.map((l, i) => `${labels[i] || `#${i + 1}`}: ${l.san} (${fmtScore(l)}) — depth ${l.depth}`);
  const engineTag = res.engine === 'stockfish' ? 'Stockfish WASM (3600+)' : 'Fast Offline Engine (~2050)';

  setCoach({
    kicker: `Top-3 Analysis · ${engineTag}`,
    headline: `Best: ${res.lines[0].san} (${fmtScore(res.lines[0])})`,
    text: res.engine === 'stockfish'
      ? 'Deep Multi-PV analysis from offline Stockfish WASM!'
      : 'Top 3 candidate moves from your upgraded offline engine. (Drop stockfish.js + .wasm in stockfish/ anytime for 3600+ depth!)',
    bullets
  });
}

function handleHint() {
  if (state.mode === 'campaign') {
    const lesson = CAMPAIGN_LESSONS[state.lessonIdx];
    const step = lesson.steps[state.lessonStepIdx];
    if (!step) return;
    state.arrows = step.arrows || [];
    renderArrows();
    setCoach({
      kicker: `Hint · ${lesson.principle}`,
      headline: lesson.title,
      text: step.hint,
      bullets: [lesson.takeaway]
    });
  } else if (state.mode === 'dojo') {
    const puz = DOJO_PUZZLES[state.puzzleIdx];
    const move = puz.accepts[0];
    state.arrows = [{ from: move.slice(0, 2), to: move.slice(2, 4), color: 'green' }];
    renderArrows();
    setCoach({
      kicker: `Dojo Hint · ${puz.theme}`,
      headline: puz.title,
      text: puz.hint
    });
  } else if (state.mode === 'spar') {
    if (state.aiThinking || state.game.turn !== state.playerColor) return;
    if (state.game.getGameStatus().over) return;
    const ranked = state.game.searchMoves(2, 1);
    if (ranked.length === 0) return;
    const best = ranked[0].move;
    const san = state.game.formatSAN(best);
    state.arrows = [{ from: best.from, to: best.to, color: 'green' }];
    renderArrows();
    const preview = state.game.clone();
    const m = preview.makeMove(best.from, best.to, best.promotion || 'q');
    const tips = m ? preview.explainMove(state.game, m) : [];
    setCoach({
      kicker: 'Coach Hint',
      headline: `Consider playing ${san}`,
      text: tips[0] || 'Look at the green arrow for the strongest continuation.',
      bullets: tips.slice(1)
    });
  } else if (state.mode === 'openings' && state.openingQuiz) {
    const op = OPENING_LAB.find(o => o.id === state.openingId);
    const exp = op?.moves[state.openingStep];
    if (exp) {
      state.arrows = [{ from: exp.uci.slice(0, 2), to: exp.uci.slice(2, 4), color: 'gold' }];
      renderArrows();
      setCoach({ kicker: 'Opening Quiz Hint', headline: op.name, text: exp.note });
    }
  } else if (state.mode === 'openings') {
    stepOpening(1);
  }
}

function handleUndo() {
  if (state.mode === 'spar') {
    if (state.aiThinking) return;
    if (state.game.history.length >= 2 && state.game.turn === state.playerColor) {
      state.game.undo();
      state.game.undo();
    } else if (state.game.history.length >= 1) {
      state.game.undo();
    }
    while (state.evalHistory.length > state.game.history.length + 1) {
      state.evalHistory.pop();
    }
    const last = state.game.history[state.game.history.length - 1];
    state.lastMove = last ? { from: last.move.from, to: last.move.to } : null;
    state.arrows = [];
    clearSelection();
    updateAll();
    saveActiveGame();
    showToast('Move undone');
  } else if (state.mode === 'openings') {
    stepOpening(-1);
  } else if (state.mode === 'replay') {
    stepReplay(-1);
  } else if (state.mode === 'campaign') {
    loadLesson(state.lessonIdx);
  } else if (state.mode === 'dojo') {
    loadPuzzle(state.puzzleIdx);
  }
}

function handleReset() {
  if (state.mode === 'campaign') loadLesson(state.lessonIdx);
  else if (state.mode === 'dojo') loadPuzzle(state.puzzleIdx);
  else if (state.mode === 'spar') startSparGame();
  else if (state.mode === 'openings') loadOpening(state.openingId);
  else if (state.mode === 'replay' && state.replayGame) openReplay(state.replayGame);
}

// ======================================================
// OFFLINE ASK COACH, VOICE MOVES & HANDS-FREE MODE
// ======================================================
let voiceRecCtrl = null;

function handleCoachQuestion(question, { fromVoice = false } = {}) {
  const cleanQ = String(question || '').trim();
  if (!cleanQ) return;

  // 1) Try phonetic voice move parser first when in a playable mode & user's turn
  const playableMode = state.mode === 'campaign' || state.mode === 'dojo' || state.mode === 'spar' || (state.mode === 'openings' && state.openingQuiz);
  const myTurn = state.mode !== 'spar' || (!state.aiThinking && state.game.turn === state.playerColor);
  if (playableMode && myTurn && !state.game.getGameStatus().over) {
    const parsed = parseVoiceMove(cleanQ, state.game);
    if (parsed) {
      if (parsed.status === 'move') {
        const m = parsed.move;
        showToast(`Played ${parsed.normalized}${parsed.assumed ? ' (near match)' : ''}`);
        if (fromVoice || voiceCoach.enabled) {
          voiceCoach.speak(`Playing ${parsed.normalized}`, { force: true });
        }
        executePlayerMove(m.from, m.to, m.promotion || 'q');
        return;
      }
      if (parsed.status === 'ambiguous') {
        // Draw gold arrows to every ambiguous candidate so user sees the choices immediately
        state.arrows = (parsed.candidates || []).slice(0, 4).map(m => ({ from: m.from, to: m.to, color: 'gold' }));
        renderArrows();
        const choiceButtons = (parsed.candidates || []).slice(0, 3).map(m => {
          const san = state.game.formatSAN(m);
          return `${san} (${m.from} to ${m.to})`;
        });
        setCoach({
          kicker: 'Near Match — Please Clarify',
          headline: `Which move did you mean?`,
          text: parsed.prompt,
          bullets: choiceButtons,
          speak: fromVoice || voiceCoach.enabled
        });
        return;
      }
      if (parsed.status === 'illegal') {
        setCoach({
          kicker: 'Move Not Legal',
          headline: `Can't play "${cleanQ}"`,
          text: parsed.reason,
          speak: fromVoice || voiceCoach.enabled
        });
        return;
      }
    }
  }

  // 2) Otherwise route to Mega Phrase & Problem-Catch Dictionary + App Voice Commands
  const side = getPlayerSide();
  const extraContext = { mode: state.mode };
  if (state.mode === 'campaign') {
    const lesson = CAMPAIGN_LESSONS[state.lessonIdx];
    extraContext.lesson = lesson;
    extraContext.stepHint = lesson?.steps?.[state.lessonStepIdx]?.hint || '';
  } else if (state.mode === 'openings') {
    const op = OPENING_LAB.find(o => o.id === state.openingId);
    extraContext.opening = op;
    extraContext.curMoveNote = op?.moves?.[Math.max(0, state.openingStep - 1)]?.note || op?.plan || '';
  } else if (state.mode === 'dojo') {
    extraContext.puzzle = DOJO_PUZZLES[state.puzzleIdx];
  }
  const res = answerCoachQuestion(cleanQ, state.game, side, extraContext);
  if (!res) return;

  if (res.matched && res.intentId && !res.command) {
    coachMemory.recordDoubt(res.intentId, cleanQ);
  }

  if (res.command) {
    runVoiceCommand(res.command);
    return;
  }

  if (res.arrows && res.arrows.length > 0) {
    state.arrows = res.arrows;
    renderArrows();
  }

  setCoach({
    kicker: res.kicker || 'Coach Answer',
    headline: res.headline,
    text: res.text,
    bullets: res.bullets || [],
    speak: fromVoice || voiceCoach.enabled
  });
}

function runVoiceCommand(cmd) {
  switch (cmd) {
    case 'undo': handleUndo(); break;
    case 'reset': handleReset(); break;
    case 'flip':
      state.orientation = state.orientation === 'w' ? 'b' : 'w';
      renderBoard();
      renderPlayerBars();
      showToast('Board flipped');
      break;
    case 'xray': els.toggleControl.click(); break;
    case 'radar': els.toggleHanging.click(); break;
    case 'center': els.toggleCenter.click(); break;
    case 'theme': els.themeBtn.click(); break;
    case 'repeat':
      if (state.lastCoachPayload) voiceCoach.speakCoach(state.lastCoachPayload, { force: true });
      break;
    case 'mute':
      if (state.profile.voiceEnabled) toggleVoiceCoach();
      else voiceCoach.stop();
      break;
    case 'voice_on':
      if (!state.profile.voiceEnabled) toggleVoiceCoach();
      break;
    case 'mode_campaign': switchMode('campaign'); break;
    case 'mode_spar': switchMode('spar'); break;
    case 'mode_dojo': switchMode('dojo'); break;
    case 'mode_openings': switchMode('openings'); break;
    case 'mode_principles': els.principlesModal.classList.remove('hidden'); break;
    case 'open_archive': openArchiveModal(); break;
    case 'step_next':
      if (state.mode === 'campaign') loadLesson(state.lessonIdx + 1);
      else if (state.mode === 'dojo') loadPuzzle(state.puzzleIdx + 1);
      else if (state.mode === 'openings') stepOpening(1);
      else if (state.mode === 'replay') stepReplay(1);
      break;
    case 'step_prev':
      if (state.mode === 'campaign') loadLesson(state.lessonIdx - 1);
      else if (state.mode === 'dojo') loadPuzzle(state.puzzleIdx - 1);
      else if (state.mode === 'openings') stepOpening(-1);
      else if (state.mode === 'replay') stepReplay(-1);
      break;
    case 'toggle_handsfree':
      if (els.handsFreeBtn) els.handsFreeBtn.click();
      break;
  }
}

function setupMicRecognition() {
  if (!els.micBtn) return;
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (els.handsFreeBtn) {
    els.handsFreeBtn.addEventListener('click', () => {
      if (!SpeechRec) {
        els.askCoachInput.focus();
        showToast('Use your Android Gboard mic inside the box for offline voice!');
        return;
      }
      state.handsFree = !state.handsFree;
      els.handsFreeBtn.classList.toggle('active', state.handsFree);
      if (state.handsFree) {
        if (!state.profile.voiceEnabled && voiceCoach.supported) {
          state.profile.voiceEnabled = true;
          voiceCoach.configure({ enabled: true });
          saveProfile();
          updateVoiceUI();
        }
        showToast('Hands-Free Voice Mode ON — speak moves anytime!');
        if (voiceRecCtrl) voiceRecCtrl.start();
      } else {
        showToast('Hands-Free Voice Mode OFF');
        if (voiceRecCtrl) voiceRecCtrl.stop();
      }
    });
  }

  if (!SpeechRec) {
    els.micBtn.title = 'Use your Android keyboard microphone inside the text box for offline voice!';
    els.micBtn.addEventListener('click', () => {
      els.askCoachInput.focus();
      showToast('Tap the mic on your Android keyboard to speak offline!');
    });
    return;
  }

  let active = false;
  let rec = null;

  const startListening = () => {
    if (active) return;
    try {
      rec = new SpeechRec();
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 2;
      active = true;
      els.micBtn.classList.add('listening');

      rec.onresult = event => {
        const res0 = event.results?.[0];
        const transcript = res0?.[0]?.transcript || '';
        if (transcript) {
          els.askCoachInput.value = transcript;
          if (!state.profile.voiceEnabled && voiceCoach.supported) {
            state.profile.voiceEnabled = true;
            voiceCoach.configure({ enabled: true });
            saveProfile();
            updateVoiceUI();
          }
          handleCoachQuestion(transcript, { fromVoice: true });
        }
      };
      rec.onerror = () => {
        if (!state.handsFree) {
          els.askCoachInput.focus();
          showToast('Offline? Tap the Gboard mic on your keyboard!');
        }
      };
      rec.onend = () => {
        active = false;
        els.micBtn.classList.remove('listening');
        if (state.handsFree) {
          setTimeout(startListening, 350);
        }
      };
      rec.start();
    } catch {
      active = false;
      els.micBtn.classList.remove('listening');
      state.handsFree = false;
      if (els.handsFreeBtn) els.handsFreeBtn.classList.remove('active');
      showToast('Tap your Android keyboard mic to speak offline!');
    }
  };

  voiceRecCtrl = {
    start: startListening,
    stop: () => {
      try { if (rec) rec.stop(); } catch {}
    }
  };

  els.micBtn.addEventListener('click', () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      els.askCoachInput.focus();
      showToast('Airplane Mode: tap the mic icon on your Gboard keyboard!');
      return;
    }
    if (active && rec) {
      state.handsFree = false;
      if (els.handsFreeBtn) els.handsFreeBtn.classList.remove('active');
      rec.stop();
    } else {
      voiceCoach.stop();
      showToast('Listening… say a move or ask a question!');
      startListening();
    }
  });
}

// ======================================================
// SAVED GAMES ARCHIVE & REPLAY
// ======================================================
function openArchiveModal() {
  renderSavedGamesList();
  els.archiveModal.classList.remove('hidden');
}

function renderSavedGamesList() {
  const games = loadSavedGames();
  els.archiveCount.textContent = `${games.length} saved`;
  els.savedGamesList.innerHTML = '';
  if (games.length === 0) {
    els.savedGamesList.innerHTML = `<div class="empty-archive">No finished games saved yet. Complete a Coached Match and it will appear here automatically!</div>`;
    return;
  }
  games.forEach(g => {
    const row = document.createElement('div');
    row.className = 'saved-game-row';
    const outcomeClass = g.outcome === 'win' ? 'win' : (g.outcome === 'loss' ? 'loss' : 'draw');
    const outcomeLabel = g.outcome === 'win' ? 'WIN' : (g.outcome === 'loss' ? 'LOSS' : 'DRAW');
    const dateShort = g.date ? g.date.slice(0, 10) : '';
    row.innerHTML = `
      <div class="sg-meta">
        <strong><span class="sg-badge ${outcomeClass}">${outcomeLabel}</span> vs ${g.personaName} (${g.personaElo})</strong>
        <small>${dateShort} · ${Math.ceil(g.moves / 2)} moves · ${g.reason} · Played ${g.playerColor === 'w' ? 'White' : 'Black'}</small>
      </div>
      <div class="sg-actions">
        <button class="action-btn" data-act="review">📊 Review</button>
        <button class="action-btn" data-act="replay">Replay</button>
        <button class="action-btn" data-act="pgn">PGN</button>
        <button class="icon-btn sg-del" data-act="del" title="Delete">✕</button>
      </div>
    `;
    row.querySelector('[data-act="review"]').addEventListener('click', async () => {
      els.archiveModal.classList.add('hidden');
      openReplay(g);
      setCoach({ kicker: 'Game Review Running…', headline: 'Calculating Accuracy %', text: 'Scanning every move of your match offline…', speak: false });
      const report = await stockfish.reviewGame(g.ucis, g.playerColor, (done, total) => {
        els.coachText.textContent = `Analyzing move ${done} / ${total}…`;
      });
      const engLabel = report.engine === 'stockfish' ? 'Stockfish WASM' : 'Offline Engine';
      const bullets = [
        `Best: ${report.counts.best} · Good: ${report.counts.good} · Inaccuracy: ${report.counts.inaccuracy} · Mistake: ${report.counts.mistake} · Blunder: ${report.counts.blunder}`
      ];
      if (report.worst && report.worst.cpLoss >= 55) {
        bullets.push(`Biggest turning point: move ${Math.ceil(report.worst.ply / 2)} (${report.worst.san}) — ${report.worst.bestSan} was better!`);
      }
      setCoach({
        kicker: `Game Review · ${engLabel}`,
        headline: `Your Accuracy: ${report.accuracy}%`,
        text: report.accuracy >= 85 ? 'Strong grandmaster-level accuracy! Keep sharpening tactics.' : report.accuracy >= 70 ? 'Solid game! Replay the turning point below to spot the missed motif.' : 'Great practice — focus on Checks, Captures, and Threats before each move!',
        bullets,
        button: report.worst ? {
          label: `Jump to Turning Point (Ply ${report.worst.ply})`,
          onClick: () => {
            state.replayStep = Math.max(0, report.worst.ply - 1);
            stepReplay(0);
          }
        } : null
      });
    });
    row.querySelector('[data-act="replay"]').addEventListener('click', () => {
      els.archiveModal.classList.add('hidden');
      openReplay(g);
    });
    row.querySelector('[data-act="pgn"]').addEventListener('click', () => {
      downloadTextFile(`gm-path-${dateShort}-${g.id}.pgn`, g.pgn || '', 'application/x-chess-pgn');
      showToast('PGN downloaded!');
    });
    row.querySelector('[data-act="del"]').addEventListener('click', () => {
      const updated = loadSavedGames().filter(x => x.id !== g.id);
      localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(updated));
      renderSavedGamesList();
    });
    els.savedGamesList.appendChild(row);
  });
}

function openReplay(savedEntry) {
  state.mode = 'replay';
  state.replayGame = savedEntry;
  state.replayStep = 0;
  state.game = new ChessGame(START_FEN);
  state.orientation = savedEntry.playerColor || 'w';
  state.lastMove = null;
  state.arrows = [];
  state.evalHistory = [0];
  const evalTemp = new ChessGame(START_FEN);
  for (const u of savedEntry.ucis) {
    if (evalTemp.moveUci(u)) state.evalHistory.push(evalTemp.evaluate());
  }
  clearSelection();
  renderLeftPanel();
  updateAll();
  setCoach({
    kicker: `Replay · ${savedEntry.outcome.toUpperCase()} vs ${savedEntry.personaName}`,
    headline: `Move 0 / ${savedEntry.ucis.length}`,
    text: 'Step through your match with ← / → keys or the buttons on the left to review key turning points and CCT threats.'
  });
}

function stepReplay(delta) {
  const g = state.replayGame;
  if (!g) return;
  const target = Math.max(0, Math.min(g.ucis.length, state.replayStep + delta));
  state.replayStep = target;
  state.game = new ChessGame(START_FEN);
  state.lastMove = null;
  for (let i = 0; i < target; i++) {
    const m = state.game.moveUci(g.ucis[i]);
    if (m && i === target - 1) state.lastMove = { from: m.from, to: m.to };
  }
  updateAll();
  renderLeftPanel();
  const lastSan = state.game.history[target - 1]?.san || 'Start';
  setCoach({
    kicker: `Replay · ${g.personaName} (${g.personaElo})`,
    headline: target === 0 ? 'Starting Position' : `${lastSan} (Ply ${target}/${g.ucis.length})`,
    text: target === g.ucis.length ? `Game ended: ${g.outcome.toUpperCase()} by ${g.reason}.` : 'Use the arrows to study candidate moves and Hanging Piece alerts.'
  });
}

function playMoveSound(move) {
  if (state.game.inCheck(state.game.turn)) sound.check();
  else if (move.castle) sound.castle();
  else if (move.captured) sound.capture();
  else sound.move();
}

// ======================================================
// LEFT PANEL RENDERING
// ======================================================
function renderLeftPanel() {
  els.leftBody.innerHTML = '';

  if (state.mode === 'campaign') {
    els.leftTitle.textContent = 'Mastery Campaign';
    els.leftBadge.textContent = `${state.profile.completedLessons.length} / ${CAMPAIGN_LESSONS.length}`;
    let lastTier = null;
    CAMPAIGN_LESSONS.forEach((lesson, idx) => {
      if (lesson.tier !== lastTier) {
        lastTier = lesson.tier;
        const h = document.createElement('div');
        h.className = 'tier-heading';
        h.textContent = `Tier ${lesson.tier} · ${lesson.tierName}`;
        els.leftBody.appendChild(h);
      }
      const done = state.profile.completedLessons.includes(lesson.id);
      const btn = document.createElement('button');
      btn.className = `lesson-item ${idx === state.lessonIdx ? 'active' : ''} ${done ? 'done' : ''}`;
      btn.innerHTML = `
        <div class="lesson-meta">
          <span class="lesson-name">${lesson.title}</span>
          <span class="lesson-sub">${lesson.principle} · +${lesson.xp} XP</span>
        </div>
        <span class="lesson-status">${done ? '✓' : idx + 1}</span>
      `;
      btn.addEventListener('click', () => loadLesson(idx));
      els.leftBody.appendChild(btn);
    });
  } else if (state.mode === 'dojo') {
    els.leftTitle.textContent = 'Tactical Dojo';
    els.leftBadge.textContent = `${state.profile.solvedPuzzles.length} / ${DOJO_PUZZLES.length}`;

    // Theme filter chips + Random Shuffle button
    const blunderCount = loadBlunders().length;
    const allPuzzles = getAllDojoPuzzles();
    const themes = ['All', ...(blunderCount > 0 ? ['My Blunders'] : []), 'Mate in 1', 'Mate in 2', 'Fork', 'Pin/Skewer', 'Discovered', 'Deflection', 'Tactics', 'Endgame'];
    const filterBar = document.createElement('div');
    filterBar.className = 'dojo-filter-bar';
    themes.forEach(th => {
      const fb = document.createElement('button');
      fb.className = `q-chip ${state.dojoThemeFilter === th ? 'active-filter' : ''}`;
      fb.textContent = th === 'My Blunders' ? `🔥 My Blunders (${blunderCount})` : th;
      fb.addEventListener('click', () => {
        state.dojoThemeFilter = th;
        renderLeftPanel();
        renderModeInlineHud();
      });
      filterBar.appendChild(fb);
    });
    const shuf = document.createElement('button');
    shuf.className = 'action-btn primary';
    shuf.style.width = '100%';
    shuf.style.marginTop = '4px';
    shuf.textContent = '🔀 Random Unsolved Puzzle';
    shuf.addEventListener('click', () => {
      const pool = allPuzzles.map((p, i) => ({ p, i }))
        .filter(({ p }) => state.dojoThemeFilter === 'All' || p.theme === state.dojoThemeFilter);
      const unsolved = pool.filter(({ p }) => p.isBlunder || !state.profile.solvedPuzzles.includes(p.id));
      const pickList = unsolved.length > 0 ? unsolved : pool;
      if (pickList.length > 0) {
        const pick = pickList[Math.floor(Math.random() * pickList.length)];
        loadPuzzle(pick.i, pick.p);
      }
    });
    els.leftBody.appendChild(filterBar);
    els.leftBody.appendChild(shuf);

    allPuzzles.forEach((puz, idx) => {
      if (state.dojoThemeFilter !== 'All' && puz.theme !== state.dojoThemeFilter) return;
      const done = !puz.isBlunder && state.profile.solvedPuzzles.includes(puz.id);
      if (els.leftBody.querySelectorAll('.lesson-item').length >= 40 && idx !== state.puzzleIdx) return;
      const btn = document.createElement('button');
      btn.className = `lesson-item ${state.activePuzzleObj?.id === puz.id ? 'active' : ''} ${done ? 'done' : ''}`;
      btn.innerHTML = `
        <div class="lesson-meta">
          <span class="lesson-name">${puz.isBlunder ? '🔥 ' : ''}${puz.title}</span>
          <span class="lesson-sub">${puz.theme} · ${puz.difficulty} Elo</span>
        </div>
        <span class="lesson-status">${done ? '✓' : puz.isBlunder ? '!' : '⚡'}</span>
      `;
      btn.addEventListener('click', () => loadPuzzle(idx, puz));
      els.leftBody.appendChild(btn);
    });
    const totalMatch = allPuzzles.filter(p => state.dojoThemeFilter === 'All' || p.theme === state.dojoThemeFilter).length;
    if (totalMatch > 40) {
      const note = document.createElement('div');
      note.className = 'dojo-count-note';
      note.textContent = `Showing 40 of ${totalMatch} puzzles — tap 🔀 Random Unsolved to explore all!`;
      els.leftBody.appendChild(note);
    }
  } else if (state.mode === 'spar') {
    els.leftTitle.textContent = 'Coached Match';
    els.leftBadge.textContent = 'Live AI';

    const pGroup = document.createElement('div');
    pGroup.className = 'config-group';
    pGroup.innerHTML = `<div class="config-label">Opponent Strength</div>`;
    AI_PERSONAS.forEach(p => {
      const b = document.createElement('button');
      b.className = `persona-btn ${state.personaId === p.id ? 'active' : ''}`;
      b.innerHTML = `<div><strong>${p.name}</strong><small>${p.desc}</small></div><span class="badge">${p.elo}</span>`;
      b.addEventListener('click', () => {
        state.personaId = p.id;
        startSparGame();
      });
      pGroup.appendChild(b);
    });
    els.leftBody.appendChild(pGroup);

    const cGroup = document.createElement('div');
    cGroup.className = 'config-group';
    cGroup.innerHTML = `<div class="config-label">Play As</div>`;
    const cRow = document.createElement('div');
    cRow.className = 'seg-row';
    cRow.style.gridTemplateColumns = '1fr 1fr';
    [['w', '♔ White'], ['b', '♚ Black']].forEach(([val, label]) => {
      const b = document.createElement('button');
      b.className = `seg-btn ${state.playerColor === val ? 'active' : ''}`;
      b.textContent = label;
      b.addEventListener('click', () => {
        state.playerColor = val;
        startSparGame();
      });
      cRow.appendChild(b);
    });
    cGroup.appendChild(cRow);
    els.leftBody.appendChild(cGroup);

    const sGroup = document.createElement('div');
    sGroup.className = 'config-group';
    sGroup.innerHTML = `<div class="config-label">Coach Feedback</div>`;
    const sRow = document.createElement('div');
    sRow.className = 'seg-row';
    [['all', 'Every Move'], ['mistakes', 'Blunders'], ['off', 'Quiet']].forEach(([val, label]) => {
      const b = document.createElement('button');
      b.className = `seg-btn ${state.coachStrictness === val ? 'active' : ''}`;
      b.textContent = label;
      b.addEventListener('click', () => {
        state.coachStrictness = val;
        renderLeftPanel();
      });
      sRow.appendChild(b);
    });
    sGroup.appendChild(sRow);
    els.leftBody.appendChild(sGroup);

    const eGroup = document.createElement('div');
    eGroup.className = 'config-group';
    eGroup.innerHTML = `<div class="config-label">Analysis &amp; AI Engine</div>`;
    const eRow = document.createElement('div');
    eRow.className = 'seg-row';
    eRow.style.gridTemplateColumns = '1fr 1fr';
    [['local', '⚡ Fast (2050)'], ['stockfish', '🐟 Stockfish']].forEach(([val, label]) => {
      const b = document.createElement('button');
      b.className = `seg-btn ${state.engineMode === val ? 'active' : ''}`;
      b.textContent = label;
      b.addEventListener('click', async () => {
        state.engineMode = val;
        if (val === 'stockfish') {
          const ok = await stockfish.probe();
          showToast(ok ? 'Stockfish WASM activated!' : 'Stockfish files not added yet — using Fast Offline Engine (2050).');
        }
        renderLeftPanel();
      });
      eRow.appendChild(b);
    });
    eGroup.appendChild(eRow);
    els.leftBody.appendChild(eGroup);

    const adGroup = document.createElement('div');
    adGroup.className = 'config-group';
    adGroup.innerHTML = `<div class="config-label">Adaptive Coaching</div>`;
    const adBtn = document.createElement('button');
    adBtn.className = `seg-btn ${state.adaptiveAi ? 'active' : ''}`;
    adBtn.style.width = '100%';
    adBtn.textContent = state.adaptiveAi ? '🎯 Target My Weakness: ON' : '🎯 Target My Weakness: OFF';
    adBtn.addEventListener('click', () => {
      state.adaptiveAi = !state.adaptiveAi;
      renderLeftPanel();
    });
    adGroup.appendChild(adBtn);
    els.leftBody.appendChild(adGroup);

    const endGroup = document.createElement('div');
    endGroup.className = 'config-group';
    endGroup.innerHTML = `<div class="config-label">Playable Endgame Drills</div>`;
    const endGrid = document.createElement('div');
    endGrid.className = 'dojo-filter-bar';
    ENDGAME_DRILLS.forEach(dr => {
      const eb = document.createElement('button');
      eb.className = 'q-chip';
      eb.textContent = `♔ ${dr.name}`;
      eb.addEventListener('click', () => startEndgameDrill(dr));
      endGrid.appendChild(eb);
    });
    endGroup.appendChild(endGrid);
    els.leftBody.appendChild(endGroup);

  } else if (state.mode === 'openings') {
    els.leftTitle.textContent = 'Opening Lab';
    const curOp = OPENING_LAB.find(o => o.id === state.openingId) || OPENING_LAB[0];
    els.leftBadge.textContent = state.openingQuiz ? 'Quiz Me' : `ECO ${curOp.eco}`;

    const qToggleRow = document.createElement('div');
    qToggleRow.className = 'seg-row';
    qToggleRow.style.gridTemplateColumns = '1fr 1fr';
    [[false, '📖 Learn'], [true, '🎯 Quiz Me']].forEach(([val, label]) => {
      const b = document.createElement('button');
      b.className = `seg-btn ${state.openingQuiz === val ? 'active' : ''}`;
      b.textContent = label;
      b.addEventListener('click', () => {
        state.openingQuiz = val;
        loadOpening(state.openingId);
      });
      qToggleRow.appendChild(b);
    });
    els.leftBody.appendChild(qToggleRow);

    if (state.openingQuiz) {
      const qBan = document.createElement('div');
      qBan.className = 'quiz-banner';
      qBan.textContent = `Quiz Mode: play ${curOp.color === 'w' ? 'White' : 'Black'}'s moves from memory! (${state.openingStep}/${curOp.moves.length})`;
      els.leftBody.appendChild(qBan);
    }

    OPENING_LAB.forEach(op => {
      const btn = document.createElement('button');
      btn.className = `lesson-item ${op.id === state.openingId ? 'active' : ''}`;
      btn.innerHTML = `
        <div class="lesson-meta">
          <span class="lesson-name">${op.name}</span>
          <span class="lesson-sub">ECO ${op.eco} · ${op.color === 'w' ? 'White' : 'Black'} plan</span>
        </div>
        <span class="lesson-status">${op.moves.length}</span>
      `;
      btn.addEventListener('click', () => loadOpening(op.id));
      els.leftBody.appendChild(btn);
    });

    const controls = document.createElement('div');
    controls.className = 'opening-step-controls';
    const prev = document.createElement('button');
    prev.className = 'action-btn';
    prev.textContent = '← Prev Move';
    prev.disabled = state.openingStep <= 0;
    prev.addEventListener('click', () => stepOpening(-1));

    const next = document.createElement('button');
    next.className = 'action-btn primary';
    next.textContent = 'Next Move →';
    next.disabled = state.openingStep >= curOp.moves.length;
    next.addEventListener('click', () => stepOpening(1));

    controls.appendChild(prev);
    controls.appendChild(next);
    els.leftBody.appendChild(controls);
  } else if (state.mode === 'daily') {
    const d = ensureDailyState();
    els.leftTitle.textContent = 'Daily 15-Min Workout';
    els.leftBadge.textContent = `${state.profile.dailyStreak || 0} 🔥`;

    // Adaptive Coach Memory Summary Card (Pillars 1, 2, 3!)
    const dueBlunders = coachMemory.getDueBlunders(loadBlunders());
    const topCause = coachMemory.getTopRootCause();
    const weakest = coachMemory.getWeakestTheme();
    const topDoubts = coachMemory.getTopDoubts(2);
    const skillList = coachMemory.getSkillElos();
    const memCard = document.createElement('div');
    memCard.className = 'coach-memory-card';
    let memBody = `<div class="coach-kicker">🧠 Adaptive Coach Memory v3</div>`;
    if (dueBlunders.length > 0) {
      memBody += `<p class="mem-line"><strong>${dueBlunders.length}</strong> blunder${dueBlunders.length === 1 ? '' : 's'} due for spaced-repetition review today!</p>`;
    }
    if (topCause) {
      memBody += `<p class="mem-line">#1 Match Habit: <strong>${topCause.label}</strong> (${topCause.count}×) — ${topCause.tip}</p>`;
    }
    if (weakest) {
      memBody += `<p class="mem-line">Weakest accuracy: <strong>${weakest.theme}</strong> (${weakest.accuracy}%)</p>`;
    }
    if (topDoubts.length > 0) {
      memBody += `<p class="mem-line">Top doubt: <strong>${topDoubts.map(x => `"${x.label}" (${x.count}×)`).join(', ')}</strong></p>`;
    }
    if (!dueBlunders.length && !topCause && !weakest && !topDoubts.length) {
      memBody += `<p class="mem-line">Play a match, solve puzzles, or ask doubts — your coach tracks Skill Elo per motif and builds your personal plan!</p>`;
    }
    // Skill-by-Skill Mini-Elo bars
    memBody += `<div class="skill-elo-grid">` + skillList.slice(0, 6).map(sk => {
      const pct = Math.max(8, Math.min(100, Math.round(((sk.elo - 600) / 1200) * 100)));
      return `<div class="sk-row"><span>${sk.skill}</span><div class="meter-track"><div class="meter-fill c-activity" style="width:${pct}%"></div></div><strong>${sk.elo}</strong></div>`;
    }).join('') + `</div>`;
    memCard.innerHTML = memBody;

    const adaptiveBtn = document.createElement('button');
    adaptiveBtn.className = 'action-btn primary';
    adaptiveBtn.style.width = '100%';
    if (dueBlunders.length > 0) {
      adaptiveBtn.textContent = `🔥 Review ${dueBlunders.length} Due Blunder${dueBlunders.length === 1 ? '' : 's'}`;
      adaptiveBtn.addEventListener('click', () => {
        state.dojoThemeFilter = 'My Blunders';
        switchMode('dojo');
        loadPuzzle(0, dueBlunders[0]);
      });
    } else {
      adaptiveBtn.textContent = '🎯 Play Adaptive Sweet-Spot Puzzle';
      adaptiveBtn.addEventListener('click', () => {
        const pick = coachMemory.pickAdaptivePuzzle(DOJO_PUZZLES, state.profile.solvedPuzzles);
        if (pick) {
          switchMode('dojo');
          loadPuzzle(0, pick.puzzle);
          showToast(`Picked for your ${pick.targetSkill} Elo (${pick.targetElo})!`);
        }
      });
    }
    memCard.appendChild(adaptiveBtn);

    if (topCause) {
      const fixLessonIdx = CAMPAIGN_LESSONS.findIndex(l => l.id === topCause.lessonId);
      if (fixLessonIdx >= 0) {
        const lBtn = document.createElement('button');
        lBtn.className = 'action-btn';
        lBtn.style.width = '100%';
        lBtn.textContent = `⚑ Fix Habit: ${CAMPAIGN_LESSONS[fixLessonIdx].title}`;
        lBtn.addEventListener('click', () => {
          state.lessonIdx = fixLessonIdx;
          switchMode('campaign');
        });
        memCard.appendChild(lBtn);
      }
    }
    els.leftBody.appendChild(memCard);

    const items = [
      { done: d.lessonDone, title: '1. Campaign Lesson', sub: 'Learn or review 1 strategic concept', go: () => {
        const nextIdx = CAMPAIGN_LESSONS.findIndex(l => !state.profile.completedLessons.includes(l.id));
        state.lessonIdx = nextIdx >= 0 ? nextIdx : 0;
        switchMode('campaign');
      }},
      { done: d.puzzles >= 5, title: `2. Tactical Dojo (${d.puzzles}/5)`, sub: `Solve 5 tactics from the ${DOJO_PUZZLES.length}-puzzle pack`, go: () => switchMode('dojo') },
      { done: d.openingDone, title: '3. Opening Quiz Me', sub: 'Complete 1 opening line from memory', go: () => { state.openingQuiz = true; switchMode('openings'); } },
      { done: d.matchDone, title: '4. Coached Match', sub: 'Finish 1 full game against the AI', go: () => switchMode('spar') }
    ];
    items.forEach(it => {
      const card = document.createElement('button');
      card.className = `daily-task-card ${it.done ? 'done' : ''}`;
      card.innerHTML = `<div><strong>${it.title}</strong><small>${it.sub}</small></div><span class="lesson-status">${it.done ? '✓' : '→'}</span>`;
      card.addEventListener('click', it.go);
      els.leftBody.appendChild(card);
    });
  } else if (state.mode === 'vision') {
    els.leftTitle.textContent = 'Vision Trainer';
    els.leftBadge.textContent = `Best ${state.profile.visionBest || 0}`;

    const modeRow = document.createElement('div');
    modeRow.className = 'seg-row';
    modeRow.style.gridTemplateColumns = '1fr 1fr';
    [['coord', 'Find Square'], ['color', 'Light / Dark']].forEach(([val, label]) => {
      const b = document.createElement('button');
      b.className = `seg-btn ${state.visionSubMode === val ? 'active' : ''}`;
      b.textContent = label;
      b.addEventListener('click', () => {
        state.visionSubMode = val;
        pickRandomVisionSquare();
        startVisionMode();
      });
      modeRow.appendChild(b);
    });
    els.leftBody.appendChild(modeRow);

    const box = document.createElement('div');
    box.className = 'vision-target-box';
    box.innerHTML = `
      <div class="coach-kicker">${state.visionSubMode === 'coord' ? 'Tap This Square' : 'What Color Is'}</div>
      <div class="vision-big-sq">${state.visionTargetSq.toUpperCase()}</div>
      <div class="vision-stats">
        <div><strong>${state.visionScore}</strong>Score</div>
        <div><strong>${state.visionStreak}</strong>Streak</div>
        <div><strong>${state.visionTimeLeft > 0 ? state.visionTimeLeft + 's' : '∞'}</strong>Timer</div>
      </div>
    `;
    els.leftBody.appendChild(box);

    if (state.visionSubMode === 'color') {
      const cRow = document.createElement('div');
      cRow.className = 'seg-row';
      cRow.style.gridTemplateColumns = '1fr 1fr';
      [['light', '□ Light'], ['dark', '■ Dark']].forEach(([val, label]) => {
        const b = document.createElement('button');
        b.className = 'action-btn primary';
        b.textContent = label;
        b.addEventListener('click', () => answerVisionColor(val));
        cRow.appendChild(b);
      });
      els.leftBody.appendChild(cRow);
    }

    const sprintBtn = document.createElement('button');
    sprintBtn.className = 'action-btn primary';
    sprintBtn.style.width = '100%';
    sprintBtn.textContent = state.visionTimeLeft > 0 ? `Sprint Active (${state.visionTimeLeft}s)…` : '⏱ Start 30s Sprint';
    sprintBtn.addEventListener('click', startVisionSprint);
    els.leftBody.appendChild(sprintBtn);

    const hideBtn = document.createElement('button');
    hideBtn.className = 'action-btn';
    hideBtn.style.width = '100%';
    hideBtn.textContent = state.visionHideCoords ? 'Show Coordinates' : 'Hide Coordinates (Hard)';
    hideBtn.addEventListener('click', () => {
      state.visionHideCoords = !state.visionHideCoords;
      renderLeftPanel();
      renderBoard();
    });
    els.leftBody.appendChild(hideBtn);
  } else if (state.mode === 'replay' && state.replayGame) {
    const g = state.replayGame;
    els.leftTitle.textContent = 'Game Replay';
    els.leftBadge.textContent = g.outcome.toUpperCase();

    const info = document.createElement('div');
    info.className = 'coach-card';
    info.innerHTML = `<div class="coach-kicker">Saved Match</div><strong>vs ${g.personaName} (${g.personaElo})</strong><p class="coach-text">${g.date.slice(0, 10)} · ${g.reason}</p>`;
    els.leftBody.appendChild(info);

    const controls = document.createElement('div');
    controls.className = 'opening-step-controls';
    const prev = document.createElement('button');
    prev.className = 'action-btn';
    prev.textContent = '← Prev';
    prev.disabled = state.replayStep <= 0;
    prev.addEventListener('click', () => stepReplay(-1));

    const next = document.createElement('button');
    next.className = 'action-btn primary';
    next.textContent = 'Next →';
    next.disabled = state.replayStep >= g.ucis.length;
    next.addEventListener('click', () => stepReplay(1));

    controls.appendChild(prev);
    controls.appendChild(next);
    els.leftBody.appendChild(controls);

    const backBtn = document.createElement('button');
    backBtn.className = 'action-btn';
    backBtn.style.width = '100%';
    backBtn.textContent = '⚔ Start New Coached Match';
    backBtn.addEventListener('click', () => switchMode('spar'));
    els.leftBody.appendChild(backBtn);
  }
}

// ======================================================
// BOARD & OVERLAY RENDERING
// ======================================================
function updateAll() {
  renderBoard();
  renderPlayerBars();
  renderEvalAndMeters();
  renderMoveList();
  renderEvalGraph();
  renderVisionInlineHud();
  renderModeInlineHud();
  updateToolbarState();
}

function renderModeInlineHud() {
  if (!els.modeInlineHud) return;
  const hud = els.modeInlineHud;
  hud.innerHTML = '';

  if (state.mode === 'openings') {
    hud.classList.remove('hidden');
    const op = OPENING_LAB.find(o => o.id === state.openingId) || OPENING_LAB[0];
    const leftG = document.createElement('div');
    leftG.className = 'mih-group';
    [[false, '📖 Learn'], [true, '🎯 Quiz Me']].forEach(([val, label]) => {
      const b = document.createElement('button');
      b.className = `mih-btn ${state.openingQuiz === val ? 'active' : ''}`;
      b.textContent = label;
      b.addEventListener('click', () => { state.openingQuiz = val; loadOpening(state.openingId); });
      leftG.appendChild(b);
    });
    const rightG = document.createElement('div');
    rightG.className = 'mih-group';
    const prev = document.createElement('button');
    prev.className = 'mih-btn';
    prev.textContent = '← Prev';
    prev.disabled = state.openingStep <= 0 || state.openingQuiz;
    prev.addEventListener('click', () => stepOpening(-1));

    const lbl = document.createElement('span');
    lbl.className = 'mih-label';
    lbl.textContent = `${state.openingStep}/${op.moves.length}`;

    const next = document.createElement('button');
    next.className = 'mih-btn primary';
    next.textContent = 'Next →';
    next.disabled = state.openingStep >= op.moves.length || state.openingQuiz;
    next.addEventListener('click', () => stepOpening(1));

    rightG.append(prev, lbl, next);
    hud.append(leftG, rightG);
  } else if (state.mode === 'dojo') {
    hud.classList.remove('hidden');
    const all = getAllDojoPuzzles();
    const bl = loadBlunders().length;
    const chips = ['All', ...(bl > 0 ? ['My Blunders'] : []), 'Mate in 1', 'Mate in 2', 'Fork', 'Deflection'];
    const leftG = document.createElement('div');
    leftG.className = 'mih-group';
    chips.forEach(th => {
      const b = document.createElement('button');
      b.className = `mih-btn ${state.dojoThemeFilter === th ? 'active' : ''}`;
      b.textContent = th === 'My Blunders' ? `🔥(${bl})` : th === 'Mate in 1' ? 'M1' : th === 'Mate in 2' ? 'M2' : th === 'Deflection' ? 'Defl' : th;
      b.addEventListener('click', () => {
        state.dojoThemeFilter = th;
        renderLeftPanel();
        renderModeInlineHud();
      });
      leftG.appendChild(b);
    });
    const shuf = document.createElement('button');
    shuf.className = 'mih-btn primary';
    shuf.textContent = '🔀 Random';
    shuf.addEventListener('click', () => {
      const pool = all.map((p, i) => ({ p, i }))
        .filter(({ p }) => state.dojoThemeFilter === 'All' || p.theme === state.dojoThemeFilter);
      const unsolved = pool.filter(({ p }) => p.isBlunder || !state.profile.solvedPuzzles.includes(p.id));
      const list = unsolved.length > 0 ? unsolved : pool;
      if (list.length > 0) {
        const pick = list[Math.floor(Math.random() * list.length)];
        loadPuzzle(pick.i, pick.p);
      }
    });
    hud.append(leftG, shuf);
  } else if (state.mode === 'campaign') {
    hud.classList.remove('hidden');
    const prev = document.createElement('button');
    prev.className = 'mih-btn';
    prev.textContent = '‹ Prev';
    prev.disabled = state.lessonIdx <= 0;
    prev.addEventListener('click', () => loadLesson(state.lessonIdx - 1));

    const lbl = document.createElement('span');
    lbl.className = 'mih-label';
    lbl.textContent = `Lesson ${state.lessonIdx + 1} / ${CAMPAIGN_LESSONS.length}`;

    const next = document.createElement('button');
    next.className = 'mih-btn primary';
    next.textContent = 'Next ›';
    next.disabled = state.lessonIdx >= CAMPAIGN_LESSONS.length - 1;
    next.addEventListener('click', () => loadLesson(state.lessonIdx + 1));

    hud.append(prev, lbl, next);
  } else {
    hud.classList.add('hidden');
  }
}

function renderVisionInlineHud() {
  if (!els.visionInlineHud) return;
  const active = state.mode === 'vision';
  els.visionInlineHud.classList.toggle('hidden', !active);
  if (!active) return;

  els.vihKicker.textContent = state.visionSubMode === 'coord' ? 'TAP' : 'COLOR';
  els.vihTarget.textContent = (state.visionTargetSq || 'E4').toUpperCase();
  els.vihScore.textContent = state.visionScore;
  els.vihStreak.textContent = state.visionStreak;
  els.vihTimer.textContent = state.visionTimeLeft > 0 ? `${state.visionTimeLeft}s` : '∞';

  els.vihActions.innerHTML = '';
  const swap = document.createElement('button');
  swap.className = 'mih-btn';
  swap.textContent = state.visionSubMode === 'coord' ? 'Color?' : 'Sq?';
  swap.addEventListener('click', () => {
    state.visionSubMode = state.visionSubMode === 'coord' ? 'color' : 'coord';
    pickRandomVisionSquare();
    startVisionMode();
  });
  els.vihActions.appendChild(swap);

  if (state.visionSubMode === 'color') {
    [['light', '□ Light'], ['dark', '■ Dark']].forEach(([val, label]) => {
      const b = document.createElement('button');
      b.className = 'mih-btn primary';
      b.textContent = label;
      b.addEventListener('click', () => answerVisionColor(val));
      els.vihActions.appendChild(b);
    });
  } else {
    const sp = document.createElement('button');
    sp.className = 'mih-btn primary';
    sp.textContent = state.visionTimeLeft > 0 ? `${state.visionTimeLeft}s` : '⏱ 30s';
    sp.addEventListener('click', startVisionSprint);
    els.vihActions.appendChild(sp);
  }
}

function renderEvalGraph() {
  if (!els.evalGraphBox || !els.evalGraphSvg) return;
  const show = (state.mode === 'spar' || state.mode === 'replay') && state.evalHistory.length >= 2;
  els.evalGraphBox.classList.toggle('hidden', !show);
  if (!show) return;

  const vals = state.evalHistory.map(v => Math.max(-600, Math.min(600, v)));
  const w = 280, h = 68;
  const midY = h / 2;
  const stepX = vals.length > 1 ? w / (vals.length - 1) : w;
  const yFor = v => midY - (v / 600) * (midY - 6);

  const pts = vals.map((v, i) => `${(i * stepX).toFixed(1)},${yFor(v).toFixed(1)}`);
  const areaPts = `0,${midY} ${pts.join(' ')} ${w},${midY}`;

  const curIdx = state.mode === 'replay' ? Math.min(state.replayStep, vals.length - 1) : vals.length - 1;
  const cx = (curIdx * stepX).toFixed(1);
  const cy = yFor(vals[curIdx]).toFixed(1);

  els.evalGraphLabel.textContent = state.mode === 'replay' ? `${vals.length - 1} plies (tap to jump)` : `${vals.length - 1} plies`;
  els.evalGraphSvg.innerHTML = `
    <line x1="0" y1="${midY}" x2="${w}" y2="${midY}" stroke="rgba(255,255,255,0.22)" stroke-dasharray="3 3" stroke-width="1"/>
    <polygon points="${areaPts}" fill="rgba(235, 224, 200, 0.28)" />
    <polyline points="${pts.join(' ')}" fill="none" stroke="#f0c869" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="4" fill="#2fd696" stroke="#0d1118" stroke-width="1.2"/>
  `;
  els.evalGraphSvg.style.cursor = state.mode === 'replay' ? 'pointer' : 'default';
  els.evalGraphSvg.onclick = state.mode === 'replay'
    ? e => {
        const rect = els.evalGraphSvg.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / (rect.width || 1)));
        const targetPly = Math.round(ratio * (vals.length - 1));
        state.replayStep = targetPly;
        stepReplay(0);
      }
    : null;
}

function updateToolbarState() {
  const canUndo = (state.mode === 'spar' && state.game.history.length > 0) ||
                  (state.mode === 'openings' && state.openingStep > 0) ||
                  state.mode === 'campaign' || state.mode === 'dojo';
  els.undoBtn.disabled = !canUndo;
  els.turnIndicator.textContent = state.game.turn === 'w' ? 'White to move' : 'Black to move';
}

function renderBoard() {
  const g = state.game;
  const rows = state.orientation === 'w' ? [0,1,2,3,4,5,6,7] : [7,6,5,4,3,2,1,0];
  const cols = state.orientation === 'w' ? [0,1,2,3,4,5,6,7] : [7,6,5,4,3,2,1,0];
  const controlMap = state.showControl ? g.getControlMap() : null;
  const hangingSet = state.showHanging ? new Set(g.getHangingSquares().map(h => h.sq)) : null;
  const checkKing = g.inCheck(g.turn) ? g.findKing(g.turn) : null;
  const targetSet = new Set(state.legalTargets.map(m => m.to));
  const centerSqs = new Set(['d4', 'e4', 'd5', 'e5']);
  const lessonGoalSqs = state.mode === 'campaign'
    ? new Set(CAMPAIGN_LESSONS[state.lessonIdx]?.highlightSquares || [])
    : new Set();

  els.board.innerHTML = '';

  rows.forEach((r, ri) => {
    cols.forEach((c, ci) => {
      const sqName = coordToSq(r, c);
      const isLight = (r + c) % 2 === 0;
      const cell = document.createElement('div');
      cell.className = `square ${isLight ? 'light' : 'dark'}`;
      cell.dataset.sq = sqName;

      if (state.mode === 'vision' && state.visionHideCoords) cell.classList.add('hide-coords');
      if (state.mode === 'vision' && state.visionFlashSq === sqName) {
        cell.classList.add(state.visionFlashOk ? 'vision-flash-ok' : 'vision-flash-bad');
      }
      if (state.lastMove && (state.lastMove.from === sqName || state.lastMove.to === sqName)) {
        cell.classList.add('last-move');
      }
      if (state.selectedSq === sqName) cell.classList.add('selected');
      if (checkKing && checkKing.r === r && checkKing.c === c) cell.classList.add('in-check');
      if (state.showCenter && centerSqs.has(sqName)) cell.classList.add('center-highlight');
      if (lessonGoalSqs.has(sqName) && !state.lessonComplete) cell.classList.add('lesson-goal');

      const piece = g.board[r][c];
      if (piece && hangingSet && hangingSet.has(sqName)) {
        cell.classList.add('hanging-alert');
      }

      // X-Ray control heatmap
      if (controlMap) {
        const w = controlMap[r][c].w;
        const b = controlMap[r][c].b;
        if (w > 0 || b > 0) {
          const layer = document.createElement('div');
          layer.className = 'xray-layer';
          if (w > b) layer.style.background = `rgba(56, 152, 255, ${Math.min(0.58, 0.16 + (w - b) * 0.15)})`;
          else if (b > w) layer.style.background = `rgba(240, 82, 82, ${Math.min(0.58, 0.16 + (b - w) * 0.15)})`;
          else layer.style.background = `rgba(217, 167, 82, 0.34)`;
          cell.appendChild(layer);
        }
      }

      // Coordinates on edges
      if (ci === 0) {
        const rk = document.createElement('span');
        rk.className = 'coord-rank';
        rk.textContent = RANKS[r];
        cell.appendChild(rk);
      }
      if (ri === 7) {
        const fl = document.createElement('span');
        fl.className = 'coord-file';
        fl.textContent = FILES[c];
        cell.appendChild(fl);
      }

      // Piece SVG
      if (piece) {
        const pEl = document.createElement('div');
        pEl.className = 'piece-el';
        pEl.innerHTML = getPieceSvg(piece.color, piece.type);
        cell.appendChild(pEl);
      }

      // Legal move dot / capture ring
      if (targetSet.has(sqName)) {
        const marker = document.createElement('div');
        marker.className = piece ? 'move-ring' : 'move-dot';
        cell.appendChild(marker);
      }

      cell.addEventListener('click', () => onSquareClick(sqName));
      cell.addEventListener('dragover', e => e.preventDefault());
      cell.addEventListener('drop', e => {
        e.preventDefault();
        const fromSq = e.dataTransfer.getData('text/plain');
        if (fromSq && fromSq !== sqName) attemptMove(fromSq, sqName);
      });
      if (piece) {
        cell.draggable = true;
        cell.addEventListener('dragstart', e => {
          e.dataTransfer.setData('text/plain', sqName);
          if (state.selectedSq !== sqName) onSquareClick(sqName);
        });
      }

      els.board.appendChild(cell);
    });
  });

  renderArrows();
}

function sqToSvgCenter(sq) {
  const { r, c } = sqToCoord(sq);
  const vr = state.orientation === 'w' ? r : 7 - r;
  const vc = state.orientation === 'w' ? c : 7 - c;
  return { x: vc * 100 + 50, y: vr * 100 + 50 };
}

function renderArrows() {
  const svg = els.arrowOverlay;
  if (!state.arrows || state.arrows.length === 0) {
    svg.innerHTML = '';
    return;
  }
  const colorMap = {
    green: '#2fd696',
    gold: '#f1be54',
    blue: '#5ea0f7',
    red: '#f06262'
  };
  let defs = '<defs>';
  Object.entries(colorMap).forEach(([name, hex]) => {
    defs += `<marker id="arrow-${name}" viewBox="0 0 10 10" refX="6.5" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="${hex}" />
    </marker>`;
  });
  defs += '</defs>';

  const lines = state.arrows.map(a => {
    const p1 = sqToSvgCenter(a.from);
    const p2 = sqToSvgCenter(a.to);
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy) || 1;
    const padStart = 18;
    const padEnd = 24;
    const x1 = p1.x + (dx / len) * padStart;
    const y1 = p1.y + (dy / len) * padStart;
    const x2 = p2.x - (dx / len) * padEnd;
    const y2 = p2.y - (dy / len) * padEnd;
    const colKey = colorMap[a.color] ? a.color : 'gold';
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
      stroke="${colorMap[colKey]}" stroke-width="13" stroke-linecap="round"
      opacity="0.82" marker-end="url(#arrow-${colKey})" />`;
  }).join('');

  svg.innerHTML = defs + lines;
}

function renderPlayerBars() {
  const mat = state.game.getCapturedAndMaterial();
  const bottomColor = state.orientation;
  const topColor = bottomColor === 'w' ? 'b' : 'w';

  const persona = AI_PERSONAS.find(p => p.id === state.personaId) || AI_PERSONAS[1];
  const labelFor = c => {
    if (state.mode === 'spar') {
      return c === state.playerColor ? `You (${c === 'w' ? 'White' : 'Black'})` : `${persona.name} (${persona.elo})`;
    }
    return c === 'w' ? 'White' : 'Black';
  };

  els.bottomPlayerName.textContent = labelFor(bottomColor);
  els.topPlayerName.textContent = labelFor(topColor);
  els.bottomPlayerBarDot = document.querySelector('#bottomPlayerBar .color-dot');
  els.topPlayerBarDot = document.querySelector('#topPlayerBar .color-dot');
  els.bottomPlayerBarDot.className = `color-dot ${bottomColor === 'w' ? 'white' : 'black'}`;
  els.topPlayerBarDot.className = `color-dot ${topColor === 'w' ? 'white' : 'black'}`;

  const renderCap = (arr, capColor) => arr.map(t => getPieceUnicode(capColor, t)).join('');
  els.bottomCaptured.textContent = bottomColor === 'w'
    ? renderCap(mat.capturedByWhite, 'b')
    : renderCap(mat.capturedByBlack, 'w');
  els.topCaptured.textContent = topColor === 'w'
    ? renderCap(mat.capturedByWhite, 'b')
    : renderCap(mat.capturedByBlack, 'w');

  const bDiff = bottomColor === 'w' ? mat.diff : -mat.diff;
  els.bottomMatChip.textContent = bDiff > 0 ? `+${bDiff}` : '';
  els.topMatChip.textContent = bDiff < 0 ? `+${-bDiff}` : '';
}

function renderEvalAndMeters() {
  const status = state.game.getGameStatus();
  let evalCp = state.game.evaluate();
  if (status.over) {
    if (status.result === 'w') evalCp = 1500;
    else if (status.result === 'b') evalCp = -1500;
    else evalCp = 0;
  }
  const clamped = Math.max(-900, Math.min(900, evalCp));
  const pct = 50 + (clamped / 900) * 46;
  els.evalFillWhite.style.height = `${pct}%`;
  const pawns = (evalCp / 100).toFixed(1);
  els.evalText.textContent = status.over && status.reason === 'checkmate'
    ? '#'
    : (evalCp >= 0 ? `+${pawns}` : pawns);

  const side = getPlayerSide();
  els.meterSideLabel.textContent = side === 'w' ? 'White' : 'Black';
  const scores = state.game.getPrinciplesScore(side);
  [['Center', scores.center], ['Activity', scores.activity], ['Safety', scores.safety], ['Structure', scores.structure]].forEach(([k, v]) => {
    $(`m${k}`).style.width = `${v}%`;
    $(`m${k}Val`).textContent = v;
  });
}

function renderMoveList() {
  els.moveList.innerHTML = '';
  const hist = state.game.history;
  for (let i = 0; i < hist.length; i += 2) {
    const num = document.createElement('div');
    num.className = 'move-num';
    num.textContent = `${i / 2 + 1}.`;
    els.moveList.appendChild(num);

    const w = document.createElement('div');
    const wActive = state.mode === 'replay' ? state.replayStep === i + 1 : i === hist.length - 1;
    w.className = `move-cell ${wActive ? 'latest' : ''}`;
    w.textContent = hist[i].san;
    if (state.mode === 'replay') {
      w.style.cursor = 'pointer';
      w.addEventListener('click', () => { state.replayStep = i + 1; stepReplay(0); });
    }
    els.moveList.appendChild(w);

    const b = document.createElement('div');
    const bActive = state.mode === 'replay' ? state.replayStep === i + 2 : i + 1 === hist.length - 1;
    b.className = `move-cell ${bActive ? 'latest' : ''}`;
    b.textContent = hist[i + 1] ? hist[i + 1].san : '';
    if (state.mode === 'replay' && hist[i + 1]) {
      b.style.cursor = 'pointer';
      b.addEventListener('click', () => { state.replayStep = i + 2; stepReplay(0); });
    }
    els.moveList.appendChild(b);
  }
  els.moveList.scrollTop = els.moveList.scrollHeight;
}

// ======================================================
// INTERACTION: SELECT, MOVE, PROMOTION
// ======================================================
function onSquareClick(sqName) {
  if (state.mode === 'vision') {
    if (state.visionSubMode === 'coord') answerVisionSquare(sqName);
    return;
  }
  if (state.mode === 'openings' && !state.openingQuiz) {
    stepOpening(1);
    return;
  }
  if (state.mode === 'replay') {
    stepReplay(1);
    return;
  }
  if (state.aiThinking) return;
  if (state.mode === 'spar' && state.game.turn !== state.playerColor) return;

  const piece = state.game.getPiece(sqName);
  if (state.selectedSq) {
    if (sqName === state.selectedSq) {
      clearSelection();
      renderBoard();
      return;
    }
    const isTarget = state.legalTargets.some(m => m.to === sqName);
    if (isTarget) {
      attemptMove(state.selectedSq, sqName);
      return;
    }
  }

  if (piece && piece.color === state.game.turn) {
    state.selectedSq = sqName;
    state.legalTargets = state.game.getLegalMoves(state.game.turn, sqName);
    sound.select();
    renderBoard();
  } else {
    clearSelection();
    renderBoard();
  }
}

function attemptMove(from, to) {
  const matching = state.game.getLegalMoves(state.game.turn, from).filter(m => m.to === to);
  if (matching.length === 0) return;

  const isPromo = matching.some(m => m.promotion);
  if (isPromo) {
    openPromoModal(from, to, state.game.turn);
    return;
  }
  executePlayerMove(from, to, null);
}

function openPromoModal(from, to, color) {
  state.pendingPromo = { from, to };
  els.promoChoices.innerHTML = '';
  ['q', 'r', 'b', 'n'].forEach(type => {
    const btn = document.createElement('button');
    btn.className = 'promo-btn';
    btn.title = pieceName(type);
    btn.innerHTML = getPieceSvg(color, type);
    btn.addEventListener('click', () => {
      els.promoModal.classList.add('hidden');
      const { from: f, to: t } = state.pendingPromo;
      state.pendingPromo = null;
      executePlayerMove(f, t, type);
    });
    els.promoChoices.appendChild(btn);
  });
  els.promoModal.classList.remove('hidden');
}

function executePlayerMove(from, to, promo) {
  if (state.mode === 'campaign') handleCampaignMove(from, to, promo || 'q');
  else if (state.mode === 'dojo') handleDojoMove(from, to, promo || 'q');
  else if (state.mode === 'openings' && state.openingQuiz) handleOpeningQuizMove(from, to, promo || 'q');
  else if (state.mode === 'spar') handleSparMove(from, to, promo || 'q');
}

init();
