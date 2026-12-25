// Phonetic Chess Speech-to-Move & Near-Meaning Normalizer
// Turns messy Android/iOS STT phrases like "night f free", "pawn before", "bishop see for",
// "short cassel", "e too e for", or "takes on d five" into safe, verified legal chess moves.

import { pieceName } from './engine.js';

// Whole-phrase & multi-word phonetic replacements before tokenization
const PHRASE_FIXES = [
  // Castling variants
  [/\b(castle|cassel|kassel|hassle|cattle|cast all|castel)\s+(king\s*side|short|small|right|o\s*o|oh\s*oh)\b/g, ' __castle_k__ '],
  [/\b(king\s*side|short|small)\s+(castle|cassel|kassel|castel)\b/g, ' __castle_k__ '],
  [/\b(castle|cassel|kassel|hassle|cattle|cast all|castel)\s+(queen\s*side|long|big|left|o\s*o\s*o)\b/g, ' __castle_q__ '],
  [/\b(queen\s*side|long|big)\s+(castle|cassel|kassel|castel)\b/g, ' __castle_q__ '],
  [/\b(o\s*-?\s*o\s*-?\s*o|oh\s+oh\s+oh|zero\s+zero\s+zero|triple\s+zero|triple\s+oh)\b/g, ' __castle_q__ '],
  [/\b(o\s*-?\s*o|oh\s+oh|zero\s+zero|double\s+zero|double\s+oh)\b/g, ' __castle_k__ '],

  // Common STT whole-square homophones
  [/\bbefore\b/g, 'b4'],
  [/\bb\s+for\b/g, 'b4'],
  [/\bb\s+fore\b/g, 'b4'],
  [/\bsee\s+(for|four|fore)\b/g, 'c4'],
  [/\bsea\s+(for|four|fore)\b/g, 'c4'],
  [/\bc\s+(for|four|fore)\b/g, 'c4'],
  [/\bde\s*(for|four|fore)\b/g, 'd4'],
  [/\bdee\s+(for|four|fore)\b/g, 'd4'],
  [/\bd\s+(for|four|fore)\b/g, 'd4'],
  [/\be\s+(for|four|fore)\b/g, 'e4'],
  [/\bea\s+four\b/g, 'e4'],
  [/\bhe\s+(for|four)\b/g, 'e4'],
  [/\ba\s+(for|four|fore)\b/g, 'a4'],
  [/\bf\s+(for|four|fore)\b/g, 'f4'],
  [/\bg\s+(for|four|fore)\b/g, 'g4'],
  [/\bh\s+(for|four|fore)\b/g, 'h4'],
  [/\b(a|e|f|g|h|b|c|d)\s+(ate|eight|aid)\b/g, '$18'],
  [/\bgate\b/g, 'g8'],
  [/\bfate\b/g, 'f8'],
  [/\b(be|bee|see|sea|dee|ee|eff|gee|age|each)\s+(one|won|two|to|too|three|free|tree|four|for|five|six|seven|eight|ate)\b/g, (_, f, r) => {
    const fm = { be: 'b', bee: 'b', see: 'c', sea: 'c', dee: 'd', ee: 'e', eff: 'f', gee: 'g', age: 'h', each: 'h' }[f] || f;
    const rm = { one: '1', won: '1', two: '2', to: '2', too: '2', three: '3', free: '3', tree: '3', four: '4', for: '4', five: '5', six: '6', seven: '7', eight: '8', ate: '8' }[r] || r;
    return `${fm}${rm}`;
  }],
  [/\b(a|b|c|d|e|f|g|h)\s+(one|won|want|two|to|too|three|free|tree|thee|four|for|fore|five|hive|six|sick|seven|eight|ate)\b/g, (_, f, r) => {
    const rm = { one: '1', won: '1', want: '1', two: '2', to: '2', too: '2', three: '3', free: '3', tree: '3', thee: '3', four: '4', for: '4', fore: '4', five: '5', hive: '5', six: '6', sick: '6', seven: '7', eight: '8', ate: '8' }[r] || r;
    return `${f}${rm}`;
  }],

  // Multi-word pieces / actions
  [/\b(en\s+passant|on\s+passant|in\s+passing)\b/g, ' __ep__ '],
  [/\b(bish\s+up|wish\s+up|be\s+shop|bishopp)\b/g, 'bishop'],
  [/\b(k?night|nite|knite|nigh|naight|nait|flight)\b/g, 'knight'],
  [/\b(takes|take|captures|capture|eats|eat|kills|kill|times|grab|grabs|x)\b/g, ' __cap__ '],
  [/\b(promote|promotes|promotion|crown|turn\s+into|becomes?|equals)\b/g, ' __promo__ ']
];

const PIECE_WORDS = {
  knight: 'n', nite: 'n', knite: 'n', horse: 'n', horsey: 'n', pony: 'n', n: 'n',
  bishop: 'b', bish: 'b', b: 'b',
  rook: 'r', book: 'r', rock: 'r', look: 'r', tower: 'r', r: 'r',
  queen: 'q', kween: 'q', clean: 'q', q: 'q',
  king: 'k', ring: 'k', k: 'k',
  pawn: 'p', pond: 'p', porn: 'p', born: 'p', p: 'p'
};

const FILE_TOKENS = {
  a: 'a', alpha: 'a', ay: 'a',
  b: 'b', bravo: 'b', bee: 'b', be: 'b',
  c: 'c', charlie: 'c', see: 'c', sea: 'c',
  d: 'd', delta: 'd', dee: 'd',
  e: 'e', echo: 'e', ee: 'e',
  f: 'f', foxtrot: 'f', eff: 'f',
  g: 'g', golf: 'g', gee: 'g',
  h: 'h', hotel: 'h', aitch: 'h', age: 'h', each: 'h'
};

const RANK_TOKENS = {
  '1': '1', one: '1', won: '1', want: '1',
  '2': '2', two: '2', to: '2', too: '2',
  '3': '3', three: '3', free: '3', tree: '3', thee: '3',
  '4': '4', four: '4', for: '4', fore: '4',
  '5': '5', five: '5', hive: '5',
  '6': '6', six: '6', sick: '6',
  '7': '7', seven: '7',
  '8': '8', eight: '8', ate: '8'
};

// Phrases that clearly ask a QUESTION or mention a concept rather than issuing a move
const QUESTION_GUARD = /^(what|why|how|who|when|where|is|are|can|could|should|would|do|does|did|explain|tell|teach|show|define|meaning|help|compare|describe|list|run)\b|\?|\b(fork|pin|skewer|opening|defense|gambit|trap|theory|mate|endgame|opposition|outpost|tactic|principle|plan|danger|hanging|score|eval|winning|losing|better|worst|bad|good|blunder|mistake|trade|rules?|value|points|undo|flip|hint|reset|repeat|mute|quiet|xray|radar|next|previous|prev|board|saved|archive)\b/;

export function normalizeChessSpeech(raw) {
  let s = String(raw || '')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Strip polite prefixes like "please play", "move my", "go", "i want to play"
  s = s.replace(/^(please\s+)?(i\s+want\s+to\s+|let\s+me\s+|can\s+i\s+)?(play|move|put|go|advance|push|slide|jump|bring|send)\s+(my\s+|the\s+)?/, '');
  // Handle "d to e four" / "e two to e four" cleanly before homophone sweep
  s = s.replace(/\b([a-h])\s+(one|won|two|too|three|free|tree|four|for|five|six|seven|eight|ate)\s+to\s+([a-h])\s+(one|won|two|too|three|free|tree|four|for|five|six|seven|eight|ate)\b/g, (_, f1, r1, f2, r2) => {
    return `${f1}${RANK_TOKENS[r1] || r1} ${f2}${RANK_TOKENS[r2] || r2}`;
  });
  // Handle "from e2 to e4" / "knight b to d2"
  s = s.replace(/\bfrom\s+/, '');

  for (const [re, rep] of PHRASE_FIXES) {
    s = s.replace(re, rep);
  }
  return s.replace(/\s+/g, ' ').trim();
}

export function extractSquares(norm) {
  const tokens = norm.split(' ').filter(Boolean);
  const squares = [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (/^[a-h][1-8]$/.test(t)) {
      squares.push(t);
    } else if (FILE_TOKENS[t] && i + 1 < tokens.length && RANK_TOKENS[tokens[i + 1]]) {
      squares.push(FILE_TOKENS[t] + RANK_TOKENS[tokens[i + 1]]);
      i++;
    }
  }
  return squares;
}

// Lightweight Levenshtein distance for near-meaning typo recovery (dictionary & speech)
export function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => i);
  for (let j = 1; j <= b.length; j++) {
    let prev = dp[0];
    dp[0] = j;
    for (let i = 1; i <= a.length; i++) {
      const temp = dp[i];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i] = Math.min(dp[i] + 1, dp[i - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[a.length];
}

// Returns:
//  null                          -> not a move command (route to dictionary/commands)
//  { status: 'move', move, ... } -> exactly 1 legal move matched!
//  { status: 'ambiguous', candidates, prompt } -> 2+ legal moves match
//  { status: 'illegal', reason, normalized } -> sounded like a move, but not legal right now
export function parseVoiceMove(raw, game) {
  if (!raw || !game) return null;
  const rawLower = String(raw).toLowerCase().trim();

  // Protect clear questions/concepts from ever accidentally playing a move
  if (QUESTION_GUARD.test(rawLower)) {
    return null;
  }

  // Handle explicit compact SAN like "Nf3", "e4", "exd5", "O-O", "Qxf7#"
  const sanCandidate = raw.trim().replace(/[+#!?]+$/, '');
  const legal = game.getLegalMoves(game.turn);
  const exactSan = legal.find(m => game.formatSAN(m, legal).replace(/[+#]+$/, '').toLowerCase() === sanCandidate.toLowerCase());
  if (exactSan) {
    return { status: 'move', move: exactSan, normalized: game.formatSAN(exactSan, legal), heard: raw };
  }

  const norm = normalizeChessSpeech(raw);
  if (!norm) return null;

  // Castling
  if (norm.includes('__castle_k__')) {
    const m = legal.find(x => x.castle === 'K');
    return m
      ? { status: 'move', move: m, normalized: 'O-O', heard: raw }
      : { status: 'illegal', reason: 'Kingside castling is not legal right now — check that your king and rook haven\'t moved and no squares between them are blocked or attacked.', normalized: 'O-O' };
  }
  if (norm.includes('__castle_q__')) {
    const m = legal.find(x => x.castle === 'Q');
    return m
      ? { status: 'move', move: m, normalized: 'O-O-O', heard: raw }
      : { status: 'illegal', reason: 'Queenside castling is not legal right now — check the back rank squares between your king and rook.', normalized: 'O-O-O' };
  }
  if (/^(castle|cassel|kassel|castel)$/.test(norm)) {
    const castles = legal.filter(x => x.castle);
    if (castles.length === 1) {
      return { status: 'move', move: castles[0], normalized: game.formatSAN(castles[0], legal), heard: raw };
    }
    if (castles.length === 2) {
      return {
        status: 'ambiguous',
        candidates: castles,
        prompt: 'Both sides are legal! Say "castle kingside" or "castle queenside".'
      };
    }
    return { status: 'illegal', reason: 'Castling is not legal in this position right now.', normalized: 'castle' };
  }

  // Extract normalized tokens
  const tokens = norm.split(' ').filter(Boolean);
  const squares = extractSquares(norm);
  const isCapture = norm.includes('__cap__');
  const isPromo = norm.includes('__promo__');

  // Detect piece type requested (and optional promotion piece)
  let pieceType = null;
  let promoPiece = null;
  let sawPromoFlag = false;
  for (const t of tokens) {
    if (t === '__promo__') { sawPromoFlag = true; continue; }
    if (PIECE_WORDS[t]) {
      if (sawPromoFlag && ['q', 'r', 'b', 'n'].includes(PIECE_WORDS[t])) {
        promoPiece = PIECE_WORDS[t];
      } else if (!pieceType) {
        pieceType = PIECE_WORDS[t];
      } else if (['q', 'r', 'b', 'n'].includes(PIECE_WORDS[t]) && !promoPiece) {
        promoPiece = PIECE_WORDS[t];
      }
    }
  }

  // Detect single-file/rank disambiguator (e.g. "knight b to d2" or "e takes d5")
  let fromFile = null;
  let fromRank = null;
  const targetSq = squares[squares.length - 1] || null;
  if (squares.length === 1) {
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (t === targetSq) break;
      if (PIECE_WORDS[t] || t === '__cap__' || t === 'to' || t === 'on' || t === 'at' || t === 'the' || t === 'my') continue;
      if (/^[a-h]$/.test(t) && !fromFile) fromFile = t;
      else if (RANK_TOKENS[t] && !fromRank) fromRank = RANK_TOKENS[t];
    }
  }

  // Must look like a move (at least 1 square, or capture + piece)
  if (squares.length === 0) {
    return null;
  }

  // Explicit 2-square move: "e2 e4" / "from e2 to e4"
  let candidates = [];
  if (squares.length >= 2) {
    const [fromSq, toSq] = squares;
    candidates = legal.filter(m => m.from === fromSq && m.to === toSq);
  } else if (targetSq) {
    candidates = legal.filter(m => m.to === targetSq);
    if (isCapture) {
      const caps = candidates.filter(m => m.captured);
      if (caps.length > 0) candidates = caps;
    }
    if (pieceType) {
      const typed = candidates.filter(m => m.piece === pieceType);
      if (typed.length > 0) candidates = typed;
      else {
        // Near-meaning fallback if user said e.g. "rook" instead of "book" or "pawn" wrong
        candidates = [];
      }
    } else if (!isCapture && !fromFile) {
      // If user just said "e4" or "c5" with no piece name, strongly prefer pawn moves (standard chess!)
      const pawnMoves = candidates.filter(m => m.piece === 'p');
      if (pawnMoves.length > 0) candidates = pawnMoves;
    }
    if (fromFile) {
      const fMatch = candidates.filter(m => m.from[0] === fromFile);
      if (fMatch.length > 0) candidates = fMatch;
    }
    if (fromRank) {
      const rMatch = candidates.filter(m => m.from[1] === fromRank);
      if (rMatch.length > 0) candidates = rMatch;
    }
  }

  // Narrow promotions cleanly
  if (candidates.some(m => m.promotion)) {
    const chosenPromo = promoPiece || 'q';
    const promoMatches = candidates.filter(m => !m.promotion || m.promotion === chosenPromo);
    if (promoMatches.length > 0) candidates = promoMatches;
  }

  if (candidates.length === 1) {
    return {
      status: 'move',
      move: candidates[0],
      normalized: game.formatSAN(candidates[0], legal),
      heard: raw
    };
  }

  if (candidates.length > 1) {
    const labels = candidates.slice(0, 4).map(m => `${pieceName(m.piece)} ${m.from} to ${m.to}`);
    return {
      status: 'ambiguous',
      candidates,
      prompt: `Multiple legal moves match: ${labels.join(', or ')}. Which one?`
    };
  }

  // Near-meaning retry: if user spoke a single square + wrong piece word (like "light f3" for "knight f3"),
  // check legal moves to that exact target square!
  if (targetSq && pieceType) {
    const fuzzyPieceToSq = legal.filter(m => m.to === targetSq);
    if (fuzzyPieceToSq.length === 1) {
      const only = fuzzyPieceToSq[0];
      return {
        status: 'move',
        move: only,
        normalized: game.formatSAN(only, legal),
        heard: raw,
        assumed: true
      };
    }
    if (fuzzyPieceToSq.length > 1) {
      const labels = fuzzyPieceToSq.slice(0, 3).map(m => `${pieceName(m.piece)} to ${m.to}`);
      return {
        status: 'ambiguous',
        candidates: fuzzyPieceToSq,
        prompt: `Did you mean ${labels.join(', or ')}?`
      };
    }
  }

  return {
    status: 'illegal',
    reason: `No legal move matches "${raw}" (heard square: ${targetSq || 'none'}). Say e.g. "knight f3", "e2 to e4", or "castle kingside".`,
    normalized: norm
  };
}
