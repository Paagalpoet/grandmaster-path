// Complete Chess Rules Engine, Alpha-Beta AI, Strategic Principles & Tactics Analyzer
// Pure ES module — runs identically in browser and Node.js.

export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
export const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];
export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export const PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
export const DISPLAY_VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

// Piece-square tables from White's perspective (row 0 = rank 8, row 7 = rank 1)
const PST = {
  p: [
    [0,  0,  0,  0,  0,  0,  0,  0],
    [50, 50, 50, 50, 50, 50, 50, 50],
    [10, 10, 20, 30, 30, 20, 10, 10],
    [5,  5, 10, 27, 27, 10,  5,  5],
    [0,  0,  0, 24, 24,  0,  0,  0],
    [5, -5,-10,  0,  0,-10, -5,  5],
    [5, 10, 10,-20,-20, 10, 10,  5],
    [0,  0,  0,  0,  0,  0,  0,  0]
  ],
  n: [
    [-50,-40,-30,-30,-30,-30,-40,-50],
    [-40,-20,  0,  0,  0,  0,-20,-40],
    [-30,  0, 10, 15, 15, 10,  0,-30],
    [-30,  5, 15, 20, 20, 15,  5,-30],
    [-30,  0, 15, 20, 20, 15,  0,-30],
    [-30,  5, 10, 15, 15, 10,  5,-30],
    [-40,-20,  0,  5,  5,  0,-20,-40],
    [-50,-40,-30,-30,-30,-30,-40,-50]
  ],
  b: [
    [-20,-10,-10,-10,-10,-10,-10,-20],
    [-10,  0,  0,  0,  0,  0,  0,-10],
    [-10,  0,  5, 10, 10,  5,  0,-10],
    [-10,  5,  5, 10, 10,  5,  5,-10],
    [-10,  0, 10, 10, 10, 10,  0,-10],
    [-10, 10, 10, 10, 10, 10, 10,-10],
    [-10,  5,  0,  0,  0,  0,  5,-10],
    [-20,-10,-10,-10,-10,-10,-10,-20]
  ],
  r: [
    [0,  0,  0,  0,  0,  0,  0,  0],
    [5, 10, 10, 10, 10, 10, 10,  5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [0,  0,  0,  5,  5,  0,  0,  0]
  ],
  q: [
    [-20,-10,-10, -5, -5,-10,-10,-20],
    [-10,  0,  0,  0,  0,  0,  0,-10],
    [-10,  0,  5,  5,  5,  5,  0,-10],
    [-5,  0,  5,  5,  5,  5,  0, -5],
    [0,  0,  5,  5,  5,  5,  0, -5],
    [-10,  5,  5,  5,  5,  5,  0,-10],
    [-10,  0,  5,  0,  0,  0,  0,-10],
    [-20,-10,-10, -5, -5,-10,-10,-20]
  ],
  k: [
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-20,-30,-30,-40,-40,-30,-30,-20],
    [-10,-20,-20,-20,-20,-20,-20,-10],
    [20, 20,  0,  0,  0,  0, 20, 20],
    [20, 30, 10,  0,  0, 10, 30, 20]
  ],
  k_end: [
    [-50,-40,-30,-20,-20,-30,-40,-50],
    [-30,-20,-10,  0,  0,-10,-20,-30],
    [-30,-10, 20, 30, 30, 20,-10,-30],
    [-30,-10, 30, 40, 40, 30,-10,-30],
    [-30,-10, 30, 40, 40, 30,-10,-30],
    [-30,-10, 20, 30, 30, 20,-10,-30],
    [-30,-30,  0,  0,  0,  0,-30,-30],
    [-50,-30,-30,-30,-30,-30,-30,-50]
  ]
};

export function sqToCoord(sq) {
  if (!sq || sq.length !== 2) return null;
  const col = FILES.indexOf(sq[0]);
  const row = RANKS.indexOf(sq[1]);
  if (col < 0 || row < 0) return null;
  return { r: row, c: col };
}

export function coordToSq(r, c) {
  if (r < 0 || r > 7 || c < 0 || c > 7) return null;
  return FILES[c] + RANKS[r];
}

export function opp(color) {
  return color === 'w' ? 'b' : 'w';
}

export class ChessGame {
  constructor(fen = START_FEN) {
    this.loadFen(fen);
  }

  loadFen(fen = START_FEN) {
    const parts = fen.trim().split(/\s+/);
    const rows = parts[0].split('/');
    this.board = Array.from({ length: 8 }, () => Array(8).fill(null));
    for (let r = 0; r < 8; r++) {
      let c = 0;
      for (const ch of rows[r]) {
        if (ch >= '1' && ch <= '8') {
          c += parseInt(ch, 10);
        } else {
          const color = ch === ch.toUpperCase() ? 'w' : 'b';
          const type = ch.toLowerCase();
          this.board[r][c] = { color, type };
          c++;
        }
      }
    }
    this.turn = parts[1] || 'w';
    const cast = parts[2] || '-';
    this.castling = {
      wK: cast.includes('K'),
      wQ: cast.includes('Q'),
      bK: cast.includes('k'),
      bQ: cast.includes('q')
    };
    this.ep = parts[3] && parts[3] !== '-' ? parts[3] : null;
    this.halfmove = parseInt(parts[4] || '0', 10);
    this.fullmove = parseInt(parts[5] || '1', 10);
    this.history = [];
    this.positionCounts = {};
    this._recordPosition();
  }

  clone() {
    const g = new ChessGame();
    g.board = this.board.map(row => row.map(cell => (cell ? { ...cell } : null)));
    g.turn = this.turn;
    g.castling = { ...this.castling };
    g.ep = this.ep;
    g.halfmove = this.halfmove;
    g.fullmove = this.fullmove;
    g.history = this.history.map(h => ({ ...h }));
    g.positionCounts = { ...this.positionCounts };
    return g;
  }

  positionKey() {
    let s = '';
    for (let r = 0; r < 8; r++) {
      let empty = 0;
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (!p) empty++;
        else {
          if (empty) { s += empty; empty = 0; }
          s += p.color === 'w' ? p.type.toUpperCase() : p.type;
        }
      }
      if (empty) s += empty;
      if (r < 7) s += '/';
    }
    const cStr = (this.castling.wK ? 'K' : '') + (this.castling.wQ ? 'Q' : '') +
                 (this.castling.bK ? 'k' : '') + (this.castling.bQ ? 'q' : '') || '-';
    return `${s} ${this.turn} ${cStr} ${this.ep || '-'}`;
  }

  toFen() {
    return `${this.positionKey()} ${this.halfmove} ${this.fullmove}`;
  }

  _recordPosition() {
    const key = this.positionKey();
    this.positionCounts[key] = (this.positionCounts[key] || 0) + 1;
  }

  getPiece(sq) {
    const coord = typeof sq === 'string' ? sqToCoord(sq) : sq;
    if (!coord) return null;
    return this.board[coord.r][coord.c];
  }

  findKing(color) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (p && p.color === color && p.type === 'k') return { r, c };
      }
    }
    return null;
  }

  isSquareAttacked(r, c, byColor) {
    // Pawn attacks
    const pawnDir = byColor === 'w' ? 1 : -1; // attacker sits at r + pawnDir
    const pr = r + pawnDir;
    if (pr >= 0 && pr < 8) {
      for (const dc of [-1, 1]) {
        const pc = c + dc;
        if (pc >= 0 && pc < 8) {
          const p = this.board[pr][pc];
          if (p && p.color === byColor && p.type === 'p') return true;
        }
      }
    }
    // Knight attacks
    const kn = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
    for (const [dr, dc] of kn) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        const p = this.board[nr][nc];
        if (p && p.color === byColor && p.type === 'n') return true;
      }
    }
    // King attacks
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const kr = r + dr, kc = c + dc;
        if (kr >= 0 && kr < 8 && kc >= 0 && kc < 8) {
          const p = this.board[kr][kc];
          if (p && p.color === byColor && p.type === 'k') return true;
        }
      }
    }
    // Diagonals (B, Q)
    const diags = [[-1,-1],[-1,1],[1,-1],[1,1]];
    for (const [dr, dc] of diags) {
      let nr = r + dr, nc = c + dc;
      while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        const p = this.board[nr][nc];
        if (p) {
          if (p.color === byColor && (p.type === 'b' || p.type === 'q')) return true;
          break;
        }
        nr += dr; nc += dc;
      }
    }
    // Straights (R, Q)
    const lines = [[-1,0],[1,0],[0,-1],[0,1]];
    for (const [dr, dc] of lines) {
      let nr = r + dr, nc = c + dc;
      while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        const p = this.board[nr][nc];
        if (p) {
          if (p.color === byColor && (p.type === 'r' || p.type === 'q')) return true;
          break;
        }
        nr += dr; nc += dc;
      }
    }
    return false;
  }

  getAttackersOf(r, c, byColor) {
    const attackers = [];
    const pawnDir = byColor === 'w' ? 1 : -1;
    const pr = r + pawnDir;
    if (pr >= 0 && pr < 8) {
      for (const dc of [-1, 1]) {
        const pc = c + dc;
        if (pc >= 0 && pc < 8) {
          const p = this.board[pr][pc];
          if (p && p.color === byColor && p.type === 'p') attackers.push({ r: pr, c: pc, piece: p });
        }
      }
    }
    const kn = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
    for (const [dr, dc] of kn) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        const p = this.board[nr][nc];
        if (p && p.color === byColor && p.type === 'n') attackers.push({ r: nr, c: nc, piece: p });
      }
    }
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const kr = r + dr, kc = c + dc;
        if (kr >= 0 && kr < 8 && kc >= 0 && kc < 8) {
          const p = this.board[kr][kc];
          if (p && p.color === byColor && p.type === 'k') attackers.push({ r: kr, c: kc, piece: p });
        }
      }
    }
    const diags = [[-1,-1],[-1,1],[1,-1],[1,1]];
    for (const [dr, dc] of diags) {
      let nr = r + dr, nc = c + dc;
      while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        const p = this.board[nr][nc];
        if (p) {
          if (p.color === byColor && (p.type === 'b' || p.type === 'q')) attackers.push({ r: nr, c: nc, piece: p });
          break;
        }
        nr += dr; nc += dc;
      }
    }
    const lines = [[-1,0],[1,0],[0,-1],[0,1]];
    for (const [dr, dc] of lines) {
      let nr = r + dr, nc = c + dc;
      while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        const p = this.board[nr][nc];
        if (p) {
          if (p.color === byColor && (p.type === 'r' || p.type === 'q')) attackers.push({ r: nr, c: nc, piece: p });
          break;
        }
        nr += dr; nc += dc;
      }
    }
    return attackers;
  }

  inCheck(color = this.turn) {
    const k = this.findKing(color);
    if (!k) return false;
    return this.isSquareAttacked(k.r, k.c, opp(color));
  }

  _pseudoMovesForSquare(r, c, color) {
    const p = this.board[r][c];
    if (!p || p.color !== color) return [];
    const moves = [];
    const addMove = (tr, tc, extra = {}) => {
      moves.push({
        fromR: r, fromC: c, toR: tr, toC: tc,
        from: coordToSq(r, c), to: coordToSq(tr, tc),
        piece: p.type, color,
        captured: extra.ep ? 'p' : (this.board[tr][tc] ? this.board[tr][tc].type : null),
        promotion: extra.promotion || null,
        castle: extra.castle || null,
        ep: !!extra.ep
      });
    };

    if (p.type === 'p') {
      const dir = color === 'w' ? -1 : 1;
      const startRow = color === 'w' ? 6 : 1;
      const promoRow = color === 'w' ? 0 : 7;
      const r1 = r + dir;
      if (r1 >= 0 && r1 < 8 && !this.board[r1][c]) {
        if (r1 === promoRow) {
          for (const pr of ['q', 'r', 'b', 'n']) addMove(r1, c, { promotion: pr });
        } else {
          addMove(r1, c);
          const r2 = r + dir * 2;
          if (r === startRow && !this.board[r2][c]) addMove(r2, c);
        }
      }
      for (const dc of [-1, 1]) {
        const tc = c + dc;
        if (r1 < 0 || r1 > 7 || tc < 0 || tc > 7) continue;
        const target = this.board[r1][tc];
        if (target && target.color !== color) {
          if (r1 === promoRow) {
            for (const pr of ['q', 'r', 'b', 'n']) addMove(r1, tc, { promotion: pr });
          } else addMove(r1, tc);
        } else if (this.ep && coordToSq(r1, tc) === this.ep) {
          addMove(r1, tc, { ep: true });
        }
      }
    } else if (p.type === 'n') {
      const jumps = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
      for (const [dr, dc] of jumps) {
        const tr = r + dr, tc = c + dc;
        if (tr < 0 || tr > 7 || tc < 0 || tc > 7) continue;
        const target = this.board[tr][tc];
        if (!target || target.color !== color) addMove(tr, tc);
      }
    } else if (p.type === 'b' || p.type === 'r' || p.type === 'q') {
      const dirs = [];
      if (p.type === 'b' || p.type === 'q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
      if (p.type === 'r' || p.type === 'q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
      for (const [dr, dc] of dirs) {
        let tr = r + dr, tc = c + dc;
        while (tr >= 0 && tr < 8 && tc >= 0 && tc < 8) {
          const target = this.board[tr][tc];
          if (!target) addMove(tr, tc);
          else {
            if (target.color !== color) addMove(tr, tc);
            break;
          }
          tr += dr; tc += dc;
        }
      }
    } else if (p.type === 'k') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const tr = r + dr, tc = c + dc;
          if (tr < 0 || tr > 7 || tc < 0 || tc > 7) continue;
          const target = this.board[tr][tc];
          if (!target || target.color !== color) addMove(tr, tc);
        }
      }
      const homeRow = color === 'w' ? 7 : 0;
      const enemy = opp(color);
      if (r === homeRow && c === 4 && !this.isSquareAttacked(homeRow, 4, enemy)) {
        const kFlag = color === 'w' ? this.castling.wK : this.castling.bK;
        const qFlag = color === 'w' ? this.castling.wQ : this.castling.bQ;
        const kRook = this.board[homeRow][7];
        if (kFlag && kRook && kRook.color === color && kRook.type === 'r' &&
            !this.board[homeRow][5] && !this.board[homeRow][6] &&
            !this.isSquareAttacked(homeRow, 5, enemy) && !this.isSquareAttacked(homeRow, 6, enemy)) {
          addMove(homeRow, 6, { castle: 'K' });
        }
        const qRook = this.board[homeRow][0];
        if (qFlag && qRook && qRook.color === color && qRook.type === 'r' &&
            !this.board[homeRow][3] && !this.board[homeRow][2] && !this.board[homeRow][1] &&
            !this.isSquareAttacked(homeRow, 3, enemy) && !this.isSquareAttacked(homeRow, 2, enemy)) {
          addMove(homeRow, 2, { castle: 'Q' });
        }
      }
    }
    return moves;
  }

  _applyRaw(move) {
    const prev = {
      move,
      capturedPiece: move.ep
        ? this.board[move.fromR][move.toC]
        : this.board[move.toR][move.toC],
      castling: { ...this.castling },
      ep: this.ep,
      halfmove: this.halfmove,
      fullmove: this.fullmove,
      turn: this.turn,
      prevPosKey: this.positionKey()
    };

    const moving = this.board[move.fromR][move.fromC];
    this.board[move.fromR][move.fromC] = null;

    if (move.ep) {
      this.board[move.fromR][move.toC] = null;
    }

    this.board[move.toR][move.toC] = move.promotion
      ? { color: moving.color, type: move.promotion }
      : moving;

    if (move.castle === 'K') {
      this.board[move.fromR][5] = this.board[move.fromR][7];
      this.board[move.fromR][7] = null;
    } else if (move.castle === 'Q') {
      this.board[move.fromR][3] = this.board[move.fromR][0];
      this.board[move.fromR][0] = null;
    }

    // Update castling rights
    if (moving.type === 'k') {
      if (moving.color === 'w') { this.castling.wK = false; this.castling.wQ = false; }
      else { this.castling.bK = false; this.castling.bQ = false; }
    }
    if (move.from === 'a1' || move.to === 'a1') this.castling.wQ = false;
    if (move.from === 'h1' || move.to === 'h1') this.castling.wK = false;
    if (move.from === 'a8' || move.to === 'a8') this.castling.bQ = false;
    if (move.from === 'h8' || move.to === 'h8') this.castling.bK = false;

    // Update en passant square
    if (moving.type === 'p' && Math.abs(move.toR - move.fromR) === 2) {
      this.ep = coordToSq((move.fromR + move.toR) / 2, move.fromC);
    } else {
      this.ep = null;
    }

    if (moving.type === 'p' || move.captured) this.halfmove = 0;
    else this.halfmove++;
    if (this.turn === 'b') this.fullmove++;
    this.turn = opp(this.turn);
    return prev;
  }

  _undoRaw(state) {
    const { move } = state;
    this.turn = state.turn;
    this.castling = state.castling;
    this.ep = state.ep;
    this.halfmove = state.halfmove;
    this.fullmove = state.fullmove;

    const placed = this.board[move.toR][move.toC];
    this.board[move.fromR][move.fromC] = move.promotion
      ? { color: placed.color, type: 'p' }
      : placed;

    if (move.ep) {
      this.board[move.toR][move.toC] = null;
      this.board[move.fromR][move.toC] = state.capturedPiece;
    } else {
      this.board[move.toR][move.toC] = state.capturedPiece;
    }

    if (move.castle === 'K') {
      this.board[move.fromR][7] = this.board[move.fromR][5];
      this.board[move.fromR][5] = null;
    } else if (move.castle === 'Q') {
      this.board[move.fromR][0] = this.board[move.fromR][3];
      this.board[move.fromR][3] = null;
    }
  }

  getLegalMoves(color = this.turn, filterFromSq = null) {
    const legal = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (filterFromSq && coordToSq(r, c) !== filterFromSq) continue;
        const p = this.board[r][c];
        if (!p || p.color !== color) continue;
        const pseudo = this._pseudoMovesForSquare(r, c, color);
        for (const m of pseudo) {
          const state = this._applyRaw(m);
          const kingSafe = !this.inCheck(color);
          this._undoRaw(state);
          if (kingSafe) legal.push(m);
        }
      }
    }
    return legal;
  }

  formatSAN(move, allLegalMoves = null) {
    if (move.castle === 'K') return 'O-O';
    if (move.castle === 'Q') return 'O-O-O';
    let san = '';
    if (move.piece === 'p') {
      if (move.captured) san += move.from[0] + 'x';
      san += move.to;
      if (move.promotion) san += '=' + move.promotion.toUpperCase();
    } else {
      san += move.piece.toUpperCase();
      const legal = allLegalMoves || this.getLegalMoves(move.color);
      const others = legal.filter(
        m => m.piece === move.piece && m.to === move.to && m.from !== move.from
      );
      if (others.length > 0) {
        const sameFile = others.some(m => m.from[0] === move.from[0]);
        const sameRank = others.some(m => m.from[1] === move.from[1]);
        if (!sameFile) san += move.from[0];
        else if (!sameRank) san += move.from[1];
        else san += move.from;
      }
      if (move.captured) san += 'x';
      san += move.to;
    }
    const state = this._applyRaw(move);
    const givesCheck = this.inCheck(this.turn);
    if (givesCheck) {
      const nextLegal = this.getLegalMoves(this.turn);
      san += nextLegal.length === 0 ? '#' : '+';
    }
    this._undoRaw(state);
    return san;
  }

  moveUci(uci) {
    if (!uci || uci.length < 4) return null;
    const from = uci.slice(0, 2);
    const to = uci.slice(2, 4);
    const promo = uci[4] ? uci[4].toLowerCase() : null;
    return this.makeMove(from, to, promo || 'q');
  }

  makeMove(from, to, promotion = 'q') {
    const legal = this.getLegalMoves(this.turn);
    const found = legal.find(m =>
      m.from === from && m.to === to && (!m.promotion || m.promotion === promotion)
    );
    if (!found) return null;
    const san = this.formatSAN(found, legal);
    const rawState = this._applyRaw(found);
    this._recordPosition();
    const record = {
      ...rawState,
      move: { ...found, san, uci: found.from + found.to + (found.promotion || '') },
      san,
      uci: found.from + found.to + (found.promotion || '')
    };
    this.history.push(record);
    return record.move;
  }

  undo() {
    if (this.history.length === 0) return null;
    const last = this.history.pop();
    const key = this.positionKey();
    if (this.positionCounts[key] > 0) this.positionCounts[key]--;
    this._undoRaw(last);
    return last.move;
  }

  getGameStatus() {
    const legal = this.getLegalMoves(this.turn);
    const inChk = this.inCheck(this.turn);
    if (legal.length === 0) {
      if (inChk) return { over: true, result: opp(this.turn), reason: 'checkmate', inCheck: true };
      return { over: true, result: 'draw', reason: 'stalemate', inCheck: false };
    }
    if (this.halfmove >= 100) return { over: true, result: 'draw', reason: 'fifty-move', inCheck: inChk };
    if ((this.positionCounts[this.positionKey()] || 0) >= 3) {
      return { over: true, result: 'draw', reason: 'repetition', inCheck: inChk };
    }
    if (this.isInsufficientMaterial()) {
      return { over: true, result: 'draw', reason: 'insufficient', inCheck: inChk };
    }
    return { over: false, result: null, reason: null, inCheck: inChk };
  }

  isInsufficientMaterial() {
    const pieces = { w: [], b: [] };
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (p && p.type !== 'k') pieces[p.color].push({ ...p, sqColor: (r + c) % 2 });
      }
    }
    const w = pieces.w, b = pieces.b;
    if (w.length === 0 && b.length === 0) return true;
    if (w.length === 0 && b.length === 1 && (b[0].type === 'b' || b[0].type === 'n')) return true;
    if (b.length === 0 && w.length === 1 && (w[0].type === 'b' || w[0].type === 'n')) return true;
    if (w.length === 1 && b.length === 1 && w[0].type === 'b' && b[0].type === 'b' && w[0].sqColor === b[0].sqColor) {
      return true;
    }
    return false;
  }

  getCapturedAndMaterial() {
    const startCounts = { p: 8, n: 2, b: 2, r: 2, q: 1 };
    const counts = {
      w: { p: 0, n: 0, b: 0, r: 0, q: 0 },
      b: { p: 0, n: 0, b: 0, r: 0, q: 0 }
    };
    let wVal = 0, bVal = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (p && p.type !== 'k') {
          counts[p.color][p.type]++;
          if (p.color === 'w') wVal += DISPLAY_VALUES[p.type];
          else bVal += DISPLAY_VALUES[p.type];
        }
      }
    }
    const lostByW = [];
    const lostByB = [];
    for (const t of ['q', 'r', 'b', 'n', 'p']) {
      for (let i = 0; i < Math.max(0, startCounts[t] - counts.w[t]); i++) lostByW.push(t);
      for (let i = 0; i < Math.max(0, startCounts[t] - counts.b[t]); i++) lostByB.push(t);
    }
    return {
      capturedByWhite: lostByB,
      capturedByBlack: lostByW,
      diff: wVal - bVal
    };
  }

  isEndgame() {
    let nonPawnMat = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (p && p.type !== 'p' && p.type !== 'k') nonPawnMat += PIECE_VALUES[p.type];
      }
    }
    return nonPawnMat <= 2600;
  }

  // Static evaluation from White's perspective in centipawns
  // Upgraded: Tapered PST + bishop pair + rook open/half-open files + 7th rank +
  // knight outposts + king pawn shield + rank-scaled passed pawns + pawn structure
  evaluate() {
    const endgame = this.isEndgame();
    let score = 0;
    let wBishops = 0, bBishops = 0;
    const wPawnFiles = Array(8).fill(0);
    const bPawnFiles = Array(8).fill(0);
    const wMaxPawnRank = Array(8).fill(-1);
    const bMinPawnRank = Array(8).fill(8);
    const wRooks = [];
    const bRooks = [];
    let wKing = null, bKing = null;

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (!p) continue;
        const tableKey = (p.type === 'k' && endgame) ? 'k_end' : p.type;
        const pstRow = p.color === 'w' ? r : 7 - r;
        const val = PIECE_VALUES[p.type] + PST[tableKey][pstRow][c];
        score += p.color === 'w' ? val : -val;

        if (p.type === 'b') {
          if (p.color === 'w') wBishops++; else bBishops++;
        } else if (p.type === 'p') {
          if (p.color === 'w') {
            wPawnFiles[c]++;
            if (r > wMaxPawnRank[c]) wMaxPawnRank[c] = r;
          } else {
            bPawnFiles[c]++;
            if (r < bMinPawnRank[c]) bMinPawnRank[c] = r;
          }
        } else if (p.type === 'r') {
          if (p.color === 'w') wRooks.push({ r, c }); else bRooks.push({ r, c });
        } else if (p.type === 'k') {
          if (p.color === 'w') wKing = { r, c }; else bKing = { r, c };
        }
      }
    }

    // Bishop pair bonus (stronger in open positions)
    if (wBishops >= 2) score += endgame ? 48 : 36;
    if (bBishops >= 2) score -= endgame ? 48 : 36;

    // Pawn structure: doubled, isolated, and rank-scaled passed pawns
    for (let c = 0; c < 8; c++) {
      if (wPawnFiles[c] > 1) score -= 16 * (wPawnFiles[c] - 1);
      if (bPawnFiles[c] > 1) score += 16 * (bPawnFiles[c] - 1);
      if (wPawnFiles[c] > 0 && ((c === 0 || wPawnFiles[c - 1] === 0) && (c === 7 || wPawnFiles[c + 1] === 0))) {
        score -= 12;
      }
      if (bPawnFiles[c] > 0 && ((c === 0 || bPawnFiles[c - 1] === 0) && (c === 7 || bPawnFiles[c + 1] === 0))) {
        score += 12;
      }
    }

    const passedBonus = [0, 12, 22, 38, 62, 105, 165, 0];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (!p || p.type !== 'p') continue;
        if (p.color === 'w') {
          let blocked = false;
          for (let cc = Math.max(0, c - 1); cc <= Math.min(7, c + 1); cc++) {
            if (bMinPawnRank[cc] < r) { blocked = true; break; }
          }
          if (!blocked) score += passedBonus[7 - r];
        } else {
          let blocked = false;
          for (let cc = Math.max(0, c - 1); cc <= Math.min(7, c + 1); cc++) {
            if (wMaxPawnRank[cc] > r) { blocked = true; break; }
          }
          if (!blocked) score -= passedBonus[r];
        }
      }
    }

    // Rooks on open / half-open files & 7th rank
    for (const rk of wRooks) {
      if (wPawnFiles[rk.c] === 0) score += bPawnFiles[rk.c] === 0 ? 24 : 12;
      if (rk.r === 1) score += 26;
    }
    for (const rk of bRooks) {
      if (bPawnFiles[rk.c] === 0) score -= wPawnFiles[rk.c] === 0 ? 24 : 12;
      if (rk.r === 6) score -= 26;
    }

    // Castled king pawn shield bonus (middlegame/opening)
    if (!endgame) {
      if (wKing && wKing.r === 7 && (wKing.c >= 5 || wKing.c <= 2)) {
        for (let dc = -1; dc <= 1; dc++) {
          const sc = wKing.c + dc;
          if (sc >= 0 && sc < 8) {
            if (this.board[6][sc]?.color === 'w' && this.board[6][sc]?.type === 'p') score += 12;
            else if (this.board[5][sc]?.color === 'w' && this.board[5][sc]?.type === 'p') score += 5;
          }
        }
      }
      if (bKing && bKing.r === 0 && (bKing.c >= 5 || bKing.c <= 2)) {
        for (let dc = -1; dc <= 1; dc++) {
          const sc = bKing.c + dc;
          if (sc >= 0 && sc < 8) {
            if (this.board[1][sc]?.color === 'b' && this.board[1][sc]?.type === 'p') score -= 12;
            else if (this.board[2][sc]?.color === 'b' && this.board[2][sc]?.type === 'p') score -= 5;
          }
        }
      }
    }

    // Knight outposts in enemy territory (supported by friendly pawn)
    for (let r = 2; r <= 5; r++) {
      for (let c = 1; c <= 6; c++) {
        const p = this.board[r][c];
        if (!p || p.type !== 'n') continue;
        if (p.color === 'w' && r <= 4) {
          const sup = (r + 1 < 8) && ((this.board[r + 1][c - 1]?.color === 'w' && this.board[r + 1][c - 1]?.type === 'p') || (this.board[r + 1][c + 1]?.color === 'w' && this.board[r + 1][c + 1]?.type === 'p'));
          if (sup) score += 18;
        } else if (p.color === 'b' && r >= 3) {
          const sup = (r - 1 >= 0) && ((this.board[r - 1][c - 1]?.color === 'b' && this.board[r - 1][c - 1]?.type === 'p') || (this.board[r - 1][c + 1]?.color === 'b' && this.board[r - 1][c + 1]?.type === 'p'));
          if (sup) score -= 18;
        }
      }
    }

    return score;
  }

  _moveKey(m) {
    return `${m.from}${m.to}${m.promotion || ''}`;
  }

  _scoreMoveOrder(m, ttBestKey = null, killers = null, history = null) {
    const mk = this._moveKey(m);
    if (ttBestKey && mk === ttBestKey) return 100000;
    let s = 0;
    if (m.captured) {
      s += 10000 + PIECE_VALUES[m.captured] * 10 - PIECE_VALUES[m.piece];
    }
    if (m.promotion) s += 9000 + PIECE_VALUES[m.promotion];
    if (killers && (killers[0] === mk || killers[1] === mk)) s += 5000;
    if (m.castle) s += 320;
    if (history) s += Math.min(2000, history.get(mk) || 0);
    if (m.to === 'd4' || m.to === 'e4' || m.to === 'd5' || m.to === 'e5') s += 55;
    return s;
  }

  _quiescence(alpha, beta, colorSign, qDepth = 0, ctx = null) {
    if (ctx && ctx.stop) return this.evaluate() * colorSign;
    if (ctx && (++ctx.nodes & 2047) === 0 && ctx.deadline && Date.now() >= ctx.deadline) {
      ctx.stop = true;
      return this.evaluate() * colorSign;
    }

    const standPat = this.evaluate() * colorSign;
    if (standPat >= beta) return beta;
    if (alpha < standPat) alpha = standPat;
    if (qDepth >= 4) return standPat;

    const moves = this.getLegalMoves(this.turn).filter(m => m.captured || m.promotion);
    moves.sort((a, b) => this._scoreMoveOrder(b) - this._scoreMoveOrder(a));
    for (const m of moves) {
      const state = this._applyRaw(m);
      const val = -this._quiescence(-beta, -alpha, -colorSign, qDepth + 1, ctx);
      this._undoRaw(state);
      if (ctx && ctx.stop) return alpha;
      if (val >= beta) return beta;
      if (val > alpha) alpha = val;
    }
    return alpha;
  }

  _negamax(depth, alpha, beta, colorSign, ply, ctx) {
    if (ctx.stop) return 0;
    if ((++ctx.nodes & 2047) === 0 && ctx.deadline && Date.now() >= ctx.deadline) {
      ctx.stop = true;
      return 0;
    }

    const origAlpha = alpha;
    const key = this.positionKey();
    const ttEntry = ctx.tt.get(key);
    if (ttEntry && ttEntry.depth >= depth) {
      if (ttEntry.flag === 0) return ttEntry.score;
      if (ttEntry.flag === 1 && ttEntry.score >= beta) return ttEntry.score;
      if (ttEntry.flag === 2 && ttEntry.score <= alpha) return ttEntry.score;
    }

    const inChk = this.inCheck(this.turn);
    const moves = this.getLegalMoves(this.turn);
    if (moves.length === 0) {
      if (inChk) return -29000 + ply;
      return 0;
    }

    // Small check extension so forcing mates are seen deeper!
    const effDepth = (inChk && ply < ctx.maxDepth + 2) ? depth + 1 : depth;
    if (effDepth <= 0) return this._quiescence(alpha, beta, colorSign, 0, ctx);

    const killers = ctx.killers[ply] || null;
    const ttBest = ttEntry ? ttEntry.bestMove : null;
    moves.sort((a, b) => this._scoreMoveOrder(b, ttBest, killers, ctx.history) - this._scoreMoveOrder(a, ttBest, killers, ctx.history));

    let best = -Infinity;
    let bestMoveKey = null;
    for (let i = 0; i < moves.length; i++) {
      const m = moves[i];
      const state = this._applyRaw(m);
      let val;
      if (i === 0) {
        val = -this._negamax(effDepth - 1, -beta, -alpha, -colorSign, ply + 1, ctx);
      } else {
        // Principal Variation Search (PVS)
        val = -this._negamax(effDepth - 1, -alpha - 1, -alpha, -colorSign, ply + 1, ctx);
        if (!ctx.stop && val > alpha && val < beta) {
          val = -this._negamax(effDepth - 1, -beta, -alpha, -colorSign, ply + 1, ctx);
        }
      }
      this._undoRaw(state);
      if (ctx.stop) return 0;

      if (val > best) {
        best = val;
        bestMoveKey = this._moveKey(m);
      }
      if (val > alpha) alpha = val;
      if (alpha >= beta) {
        if (!m.captured && !m.promotion) {
          if (!ctx.killers[ply]) ctx.killers[ply] = [null, null];
          const mk = this._moveKey(m);
          if (ctx.killers[ply][0] !== mk) {
            ctx.killers[ply][1] = ctx.killers[ply][0];
            ctx.killers[ply][0] = mk;
          }
          ctx.history.set(mk, (ctx.history.get(mk) || 0) + depth * depth);
        }
        break;
      }
    }

    if (ctx.tt.size < 60000) {
      let flag = 0;
      if (best <= origAlpha) flag = 2;
      else if (best >= beta) flag = 1;
      ctx.tt.set(key, { depth, score: best, flag, bestMove: bestMoveKey });
    }
    return best;
  }

  // Iterative-deepening PVS + Transposition Table search
  // Returns ranked legal moves from side-to-move's perspective (score in cp for side to move)
  searchMoves(depth = 3, maxReturn = 5, timeMs = 0) {
    const legal = this.getLegalMoves(this.turn);
    if (legal.length === 0) return [];
    const colorSign = this.turn === 'w' ? 1 : -1;
    const ctx = {
      tt: new Map(),
      killers: [],
      history: new Map(),
      nodes: 0,
      maxDepth: depth,
      deadline: timeMs > 0 ? Date.now() + timeMs : 0,
      stop: false
    };

    let bestResults = legal.map(m => ({ move: m, score: this._scoreMoveOrder(m) }));
    for (let d = 1; d <= depth; d++) {
      ctx.stop = false;
      const curResults = [];
      const orderMap = new Map(bestResults.map((r, i) => [this._moveKey(r.move), 100000 - i * 10]));
      legal.sort((a, b) => (orderMap.get(this._moveKey(b)) || 0) - (orderMap.get(this._moveKey(a)) || 0));

      for (const m of legal) {
        const state = this._applyRaw(m);
        const val = -this._negamax(Math.max(0, d - 1), -32000, 32000, -colorSign, 1, ctx);
        this._undoRaw(state);
        if (ctx.stop) break;
        curResults.push({ move: m, score: val });
      }
      if (!ctx.stop && curResults.length === legal.length) {
        curResults.sort((a, b) => b.score - a.score);
        bestResults = curResults;
        // Stop early if forced mate found
        if (Math.abs(bestResults[0].score) >= 28000) break;
      } else {
        break;
      }
    }
    return bestResults.slice(0, maxReturn);
  }

  getBestMove(depth = 3, randomness = 0, timeMs = 950) {
    // Check optional opening book first for instant master theory play
    const bookMove = this.lookupBookMove && this.lookupBookMove();
    if (bookMove) return { move: bookMove, score: 0, book: true };

    const top = this.searchMoves(depth, 6, timeMs);
    if (top.length === 0) return null;
    if (randomness <= 0 || top.length === 1) return top[0];
    const threshold = top[0].score - randomness;
    const pool = top.filter(r => r.score >= threshold);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // Analyze the control map for X-Ray heatmap overlays
  getControlMap() {
    const map = Array.from({ length: 8 }, () =>
      Array.from({ length: 8 }, () => ({ w: 0, b: 0 }))
    );
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        map[r][c].w = this.getAttackersOf(r, c, 'w').length;
        map[r][c].b = this.getAttackersOf(r, c, 'b').length;
      }
    }
    return map;
  }

  getHangingSquares() {
    const hanging = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (!p || p.type === 'k') continue;
        const atk = this.getAttackersOf(r, c, opp(p.color));
        const def = this.getAttackersOf(r, c, p.color);
        if (atk.length > 0 && def.length === 0) {
          hanging.push({ sq: coordToSq(r, c), color: p.color, type: p.type, severity: 'undefended' });
        } else if (atk.length > 0) {
          const minAtk = Math.min(...atk.map(a => PIECE_VALUES[a.piece.type]));
          if (minAtk < PIECE_VALUES[p.type]) {
            hanging.push({ sq: coordToSq(r, c), color: p.color, type: p.type, severity: 'under-attack' });
          }
        }
      }
    }
    return hanging;
  }

  // Compute human-readable strategic principle meters for a color (0..100)
  getPrinciplesScore(color = 'w') {
    const center = ['d4', 'e4', 'd5', 'e5'];
    const extCenter = ['c3','d3','e3','f3','c4','f4','c5','f5','c6','d6','e6','f6'];

    // 1. Center Control
    let centerPts = 0;
    for (const sq of center) {
      const { r, c } = sqToCoord(sq);
      const p = this.board[r][c];
      if (p && p.color === color) centerPts += p.type === 'p' ? 20 : 12;
      const ctrl = this.getAttackersOf(r, c, color).length;
      centerPts += Math.min(ctrl, 3) * 7;
    }
    for (const sq of extCenter) {
      const { r, c } = sqToCoord(sq);
      if (this.board[r][c]?.color === color) centerPts += 4;
      if (this.getAttackersOf(r, c, color).length > 0) centerPts += 2;
    }
    const centerScore = Math.max(5, Math.min(100, Math.round(centerPts * 0.9)));

    // 2. Development & Piece Activity
    let devPts = 0;
    const homeRow = color === 'w' ? 7 : 0;
    const minorStarts = [1, 2, 5, 6];
    for (const c of minorStarts) {
      const p = this.board[homeRow][c];
      if (!p || p.color !== color || (p.type !== 'n' && p.type !== 'b')) devPts += 22;
    }
    const mob = this.getLegalMoves(color).length;
    devPts = Math.round(devPts * 0.6 + Math.min(100, mob * 2.5) * 0.4);
    const activityScore = Math.max(5, Math.min(100, devPts));

    // 3. King Safety
    let safety = 55;
    const king = this.findKing(color);
    if (king) {
      const isCastled = king.r === homeRow && (king.c >= 6 || king.c <= 2);
      if (isCastled) safety += 26;
      else if (this.fullmove <= 12 && king.c === 4 && !this.isEndgame()) safety -= 14;
      else if (this.isEndgame()) safety += 20;

      // Pawn shield check
      const shieldDir = color === 'w' ? -1 : 1;
      let shieldCount = 0;
      for (const dc of [-1, 0, 1]) {
        const sr = king.r + shieldDir, sc = king.c + dc;
        if (sr >= 0 && sr < 8 && sc >= 0 && sc < 8) {
          const sp = this.board[sr][sc];
          if (sp && sp.color === color && sp.type === 'p') shieldCount++;
        }
      }
      if (!this.isEndgame()) safety += (shieldCount - 1.5) * 11;

      // Enemy attackers near king
      let danger = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const kr = king.r + dr, kc = king.c + dc;
          if (kr >= 0 && kr < 8 && kc >= 0 && kc < 8) {
            danger += this.getAttackersOf(kr, kc, opp(color)).length;
          }
        }
      }
      safety -= danger * 6;
    }
    const safetyScore = Math.max(5, Math.min(100, Math.round(safety)));

    // 4. Pawn Structure
    let struct = 82;
    const files = Array(8).fill(0);
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (p && p.color === color && p.type === 'p') files[c]++;
      }
    }
    for (let c = 0; c < 8; c++) {
      if (files[c] > 1) struct -= 14 * (files[c] - 1);
      if (files[c] > 0 && (c === 0 || files[c - 1] === 0) && (c === 7 || files[c + 1] === 0)) {
        struct -= 11;
      }
    }
    // Passed pawn bonus
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (!p || p.color !== color || p.type !== 'p') continue;
        let blocked = false;
        const dir = color === 'w' ? -1 : 1;
        for (let rr = r + dir; rr >= 0 && rr < 8; rr += dir) {
          for (let cc = Math.max(0, c - 1); cc <= Math.min(7, c + 1); cc++) {
            const ep = this.board[rr][cc];
            if (ep && ep.color === opp(color) && ep.type === 'p') blocked = true;
          }
        }
        if (!blocked) struct += 10;
      }
    }
    const structureScore = Math.max(10, Math.min(100, Math.round(struct)));

    return {
      center: centerScore,
      activity: activityScore,
      safety: safetyScore,
      structure: structureScore
    };
  }

  // Compute opponent's strongest threat if sideToMove skipped its turn (null-move preview)
  getOpponentThreat(side = this.turn) {
    const enemy = opp(side);
    if (this.inCheck(side)) {
      const k = this.findKing(side);
      if (k) {
        const atks = this.getAttackersOf(k.r, k.c, enemy);
        if (atks.length > 0) {
          const a = atks[0];
          return {
            inCheckAlready: true,
            from: coordToSq(a.r, a.c),
            to: coordToSq(k.r, k.c),
            san: `${pieceName(a.piece.type)} on ${coordToSq(a.r, a.c)}`,
            isMate: false,
            desc: `You're already in CHECK from the enemy ${pieceName(a.piece.type)} on ${coordToSq(a.r, a.c)} — answer the check first!`
          };
        }
      }
    }
    const nullG = this.clone();
    nullG.turn = enemy;
    nullG.ep = null;
    if (nullG.inCheck(side)) return null;
    const ranked = nullG.searchMoves(2, 1, 280);
    if (!ranked || ranked.length === 0) return null;
    const best = ranked[0].move;
    const san = nullG.formatSAN(best);
    const isMate = san.includes('#');
    const isCheck = san.includes('+');
    let targetDesc = '';
    if (isMate) targetDesc = `delivers CHECKMATE!`;
    else if (best.captured) targetDesc = `captures your ${pieceName(best.captured)} on ${best.to}!`;
    else if (isCheck) targetDesc = `gives check!`;
    else targetDesc = `improves their ${pieceName(best.piece)} toward ${best.to}.`;
    const who = enemy === 'w' ? 'White' : 'Black';
    return {
      inCheckAlready: false,
      from: best.from,
      to: best.to,
      san,
      isMate,
      isCheck,
      captured: best.captured || null,
      score: ranked[0].score,
      desc: `If you skip your turn, ${who} threatens ${san} — ${targetDesc}`
    };
  }

  // Explain a played move in human strategic & tactical terms (board-aware "Because...")
  explainMove(preGame, move, gradeInfo = null) {
    const tips = [];
    const post = this;
    const myColor = move.color;
    const enemy = opp(myColor);
    const center = ['d4', 'e4', 'd5', 'e5'];
    const { r: tr, c: tc } = sqToCoord(move.to);

    if (post.inCheck(enemy)) {
      const nextLegal = post.getLegalMoves(enemy);
      if (nextLegal.length === 0) {
        tips.push(`Checkmate! Because ${move.to} traps the enemy king with zero escape squares — game over!`);
        return tips;
      }
      tips.push(`Because it yells CHECK at the enemy king on ${coordToSq(post.findKing(enemy).r, post.findKing(enemy).c)}, forcing them to react right away!`);
    }
    if (move.castle === 'K' || move.castle === 'Q') {
      tips.push(`Because castling tucks your king safely behind its pawns AND launches your rook toward the middle in one single turn.`);
    }
    if (center.includes(move.to)) {
      tips.push(`Because ${move.to} is one of the 4 golden center squares — from here your pieces can reach both sides of the board.`);
    }
    if (move.piece === 'n' || move.piece === 'b') {
      const homeRow = myColor === 'w' ? '1' : '8';
      if (move.from[1] === homeRow) {
        tips.push(`Because it wakes up your ${pieceName(move.piece)} off ${move.from} and puts it into the game.`);
      }
    }
    // Check specific enemy pieces now attacked from the destination square (concrete board story!)
    const hitEnemies = post._getAttackedEnemyPieces(tr, tc, myColor);
    const highValueHits = hitEnemies.filter(t => t.type !== 'p' && t.type !== 'k');
    const undefHits = hitEnemies.filter(t => post.getAttackersOf(t.r, t.c, enemy).length === 0);
    if (move.piece !== 'p' && undefHits.length > 0 && !post.inCheck(enemy)) {
      const u = undefHits[0];
      tips.push(`Points straight at the undefended enemy ${pieceName(u.type)} on ${coordToSq(u.r, u.c)}!`);
    } else if (move.piece === 'b' && (move.to === 'c4' || move.to === 'c5')) {
      const targetWeak = myColor === 'w' ? 'f7' : 'f2';
      tips.push(`Aims directly at the opponent's weakest starting square ${targetWeak} (guarded only by their king)!`);
    } else if (highValueHits.length === 1 && !move.captured) {
      const t = highValueHits[0];
      if (PIECE_VALUES[t.type] > PIECE_VALUES[move.piece]) {
        tips.push(`Threatens the enemy ${pieceName(t.type)} on ${coordToSq(t.r, t.c)} — making them spend a turn moving it!`);
      }
    }

    if (move.captured) {
      const diff = PIECE_VALUES[move.captured] - PIECE_VALUES[move.piece];
      if (diff > 0) {
        tips.push(`Because trading your ${pieceName(move.piece)} for their higher-value ${pieceName(move.captured)} wins material!`);
      } else {
        tips.push(`Captures their ${pieceName(move.captured)} on ${move.to} — always verify if they can take back!`);
      }
    }
    if (move.promotion) {
      tips.push(`Because turning your pawn into a ${pieceName(move.promotion)} creates overwhelming winning power!`);
    }
    // Check if the moved piece now forks 2+ valuable enemy pieces
    const targets = hitEnemies.filter(t =>
      t.type === 'k' || t.type === 'q' || t.type === 'r' ||
      post.getAttackersOf(t.r, t.c, myColor).length > post.getAttackersOf(t.r, t.c, enemy).length
    );
    if (targets.length >= 2) {
      tips.push(`Creates a tactical fork attacking ${targets.map(t => pieceName(t.type) + ' on ' + coordToSq(t.r, t.c)).join(' and ')} at the same time!`);
    }

    // Warn about leaving a piece hanging
    const postHanging = post.getHangingSquares().filter(h => h.color === myColor);
    const preHangingSqs = new Set(preGame.getHangingSquares().filter(h => h.color === myColor).map(h => h.sq));
    const newlyHanging = postHanging.filter(h => !preHangingSqs.has(h.sq));
    if (newlyHanging.length > 0 && (!gradeInfo || gradeInfo.cpLoss >= 70)) {
      const h = newlyHanging[0];
      tips.push(`Watch out: your ${pieceName(h.type)} on ${h.sq} is now ${h.severity === 'undefended' ? 'undefended' : 'vulnerable to capture'}!`);
    }

    // Opening queen-too-early warning
    if (move.piece === 'q' && preGame.fullmove <= 5 && !move.captured && (!gradeInfo || gradeInfo.cpLoss >= 40)) {
      tips.push('Moving the queen too early lets your opponent wake up knights and bishops by chasing her around.');
    }

    // Same piece moved twice in opening
    if (preGame.fullmove <= 7 && (move.piece === 'n' || move.piece === 'b') &&
        move.from[1] !== (myColor === 'w' ? '1' : '8') && !move.captured &&
        (!gradeInfo || gradeInfo.cpLoss >= 50)) {
      tips.push('Opening rule: try to wake up each knight and bishop once before moving the same piece twice.');
    }

    if (tips.length === 0) {
      tips.push('Solid move that keeps your pieces safe and prepares your next attacking plan.');
    }
    return tips;
  }

  exportPGN(meta = {}) {
    const dateStr = meta.date || new Date().toISOString().slice(0, 10).replace(/-/g, '.');
    const result = meta.result || '*';
    const headers = [
      `[Event "${meta.event || 'Grandmaster Path Coached Match'}"]`,
      `[Site "Grandmaster Path (Offline)"]`,
      `[Date "${dateStr}"]`,
      `[White "${meta.white || 'White'}"]`,
      `[Black "${meta.black || 'Black'}"]`,
      `[Result "${result}"]`
    ];
    const parts = [];
    for (let i = 0; i < this.history.length; i += 2) {
      const moveNum = i / 2 + 1;
      const wSan = this.history[i].san;
      const bSan = this.history[i + 1] ? ` ${this.history[i + 1].san}` : '';
      parts.push(`${moveNum}. ${wSan}${bSan}`);
    }
    parts.push(result);
    return headers.join('\n') + '\n\n' + parts.join(' ') + '\n';
  }

  _getAttackedEnemyPieces(r, c, byColor) {
    const res = [];
    const enemy = opp(byColor);
    const moves = this._pseudoMovesForSquare(r, c, byColor);
    for (const m of moves) {
      const target = this.board[m.toR][m.toC];
      if (target && target.color === enemy) {
        res.push({ r: m.toR, c: m.toC, type: target.type });
      }
    }
    return res;
  }
}

export function gradeMove(cpLoss, isBest) {
  if (isBest || cpLoss <= 18) return { label: 'Best', key: 'best', symbol: '★' };
  if (cpLoss <= 50) return { label: 'Good', key: 'good', symbol: '✓' };
  if (cpLoss <= 120) return { label: 'Inaccuracy', key: 'inaccuracy', symbol: '?!' };
  if (cpLoss <= 260) return { label: 'Mistake', key: 'mistake', symbol: '?' };
  return { label: 'Blunder', key: 'blunder', symbol: '??' };
}

export function pieceName(type) {
  return { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }[type] || 'piece';
}
