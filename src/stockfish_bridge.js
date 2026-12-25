// Stockfish Lite (WASM) UCI Web Worker Bridge + Graceful Local Engine Fallback
// Works on standard Netlify HTTPS with single-threaded stockfish-lite (zero COOP/COEP headers!).
// If ./stockfish/stockfish.js is not present yet, automatically falls back to our upgraded local engine.

import { ChessGame, gradeMove } from './engine.js';

// Parse a single UCI "info ..." line into structured Multi-PV data
export function parseUciInfoLine(line) {
  if (!line || !line.startsWith('info ') || !line.includes(' pv ')) return null;
  const depthM = line.match(/\bdepth (\d+)/);
  const mpvM = line.match(/\bmultipv (\d+)/);
  const cpM = line.match(/\bscore cp (-?\d+)/);
  const mateM = line.match(/\bscore mate (-?\d+)/);
  const pvM = line.match(/\bpv (.+)$/);
  if (!pvM) return null;
  const pv = pvM[1].trim().split(/\s+/).filter(Boolean);
  let scoreCp = 0;
  let mate = null;
  if (mateM) {
    mate = parseInt(mateM[1], 10);
    scoreCp = mate > 0 ? 29000 - Math.abs(mate) * 100 : -29000 + Math.abs(mate) * 100;
  } else if (cpM) {
    scoreCp = parseInt(cpM[1], 10);
  }
  return {
    depth: depthM ? parseInt(depthM[1], 10) : 0,
    multipv: mpvM ? parseInt(mpvM[1], 10) : 1,
    scoreCp,
    mate,
    uci: pv[0] || '',
    pv
  };
}

// Chess.com-style move accuracy formula from centipawn loss (0..100%)
export function cpLossToAccuracy(cpLoss) {
  const loss = Math.max(0, cpLoss);
  const raw = 103.1668 * Math.exp(-0.04354 * (loss / 10)) - 3.1669;
  return Math.max(0, Math.min(100, raw));
}

class StockfishBridge {
  constructor() {
    this.worker = null;
    this.workerPath = null;
    this.ready = false;
    this.available = null; // null = unchecked, true = found, false = missing
    this.busy = false;
    this._probePromise = null;
    this.statusText = 'Not checked';
  }

  async probe() {
    if (this.available !== null) return this.available;
    if (this._probePromise) return this._probePromise;
    if (typeof window === 'undefined' || typeof fetch === 'undefined') {
      this.available = false;
      return false;
    }
    const candidates = [
      './stockfish/stockfish-19-lite-single.js',
      './stockfish/stockfish.js'
    ];
    this._probePromise = (async () => {
      for (const path of candidates) {
        try {
          const res = await fetch(path, { method: 'HEAD', cache: 'no-store' });
          if (res && res.ok) {
            this.available = true;
            this.workerPath = path;
            this.statusText = `Stockfish WASM detected (${path.split('/').pop()})`;
            return true;
          }
        } catch {}
      }
      this.available = false;
      this.statusText = 'Local Engine active (drop Stockfish lite-single .js + .wasm into stockfish/ to unlock 3600+ Elo)';
      return false;
    })();
    return this._probePromise;
  }

  async ensureReady() {
    if (this.ready && this.worker) return true;
    const ok = await this.probe();
    if (!ok || !this.workerPath) return false;

    return new Promise(resolve => {
      try {
        this.worker = new Worker(this.workerPath);
        const timeout = setTimeout(() => resolve(false), 6000);
        const onMsg = e => {
          const line = String(e.data || '');
          if (line.includes('uciok')) {
            this.worker.postMessage('isready');
          } else if (line.includes('readyok')) {
            clearTimeout(timeout);
            this.worker.removeEventListener('message', onMsg);
            this.ready = true;
            this.statusText = 'Stockfish Ready (Offline WASM)';
            resolve(true);
          }
        };
        this.worker.addEventListener('message', onMsg);
        this.worker.addEventListener('error', () => {
          clearTimeout(timeout);
          this.available = false;
          this.ready = false;
          resolve(false);
        });
        this.worker.postMessage('uci');
      } catch {
        this.available = false;
        resolve(false);
      }
    });
  }

  // Analyze a position and return top N candidate lines { engine, lines: [{ uci, san, scoreCp, mate, pv }] }
  async analyzePosition(game, { multiPv = 3, depth = 12, moveTimeMs = 850, skillLevel = 20 } = {}) {
    const canUseSF = await this.ensureReady();
    if (canUseSF && this.worker && !this.busy) {
      this.busy = true;
      try {
        const fen = game.toFen();
        const lines = await new Promise(resolve => {
          const bestByMpv = new Map();
          const timer = setTimeout(() => {
            this.worker.removeEventListener('message', onMsg);
            resolve([...bestByMpv.values()].sort((a, b) => a.multipv - b.multipv));
          }, moveTimeMs + 1800);

          const onMsg = e => {
            const line = String(e.data || '');
            if (line.startsWith('info ')) {
              const parsed = parseUciInfoLine(line);
              if (parsed) {
                const prev = bestByMpv.get(parsed.multipv);
                if (!prev || parsed.depth >= prev.depth) {
                  bestByMpv.set(parsed.multipv, parsed);
                }
              }
            } else if (line.startsWith('bestmove ')) {
              clearTimeout(timer);
              this.worker.removeEventListener('message', onMsg);
              resolve([...bestByMpv.values()].sort((a, b) => a.multipv - b.multipv));
            }
          };
          this.worker.addEventListener('message', onMsg);
          this.worker.postMessage(`setoption name MultiPV value ${multiPv}`);
          this.worker.postMessage(`setoption name Skill Level value ${Math.max(0, Math.min(20, skillLevel))}`);
          this.worker.postMessage(`position fen ${fen}`);
          this.worker.postMessage(`go movetime ${moveTimeMs} depth ${depth}`);
        });

        this.busy = false;
        if (lines.length > 0) {
          const legal = game.getLegalMoves(game.turn);
          const enriched = lines.slice(0, multiPv).map(l => {
            const mv = legal.find(m => (m.from + m.to + (m.promotion || '')) === l.uci);
            return {
              ...l,
              san: mv ? game.formatSAN(mv, legal) : l.uci,
              from: l.uci.slice(0, 2),
              to: l.uci.slice(2, 4),
              promotion: l.uci[4] || null
            };
          });
          return { engine: 'stockfish', lines: enriched };
        }
      } catch {
        this.busy = false;
      }
    }

    // Automatic instant fallback: upgraded local PVS + TT engine!
    const top = game.searchMoves(3, multiPv, Math.min(700, moveTimeMs));
    const legal = game.getLegalMoves(game.turn);
    const lines = top.map((r, i) => ({
      multipv: i + 1,
      depth: 3,
      scoreCp: r.score,
      mate: Math.abs(r.score) >= 28000 ? Math.sign(r.score) * Math.max(1, Math.round((29000 - Math.abs(r.score)) / 2)) : null,
      uci: r.move.from + r.move.to + (r.move.promotion || ''),
      san: game.formatSAN(r.move, legal),
      from: r.move.from,
      to: r.move.to,
      promotion: r.move.promotion || null,
      pv: [r.move.from + r.move.to + (r.move.promotion || '')]
    }));
    return { engine: 'local', lines };
  }

  // Full Post-Game Review: calculates Accuracy %, move grades, and biggest turning point
  async reviewGame(ucis, playerColor = 'w', onProgress = null) {
    const g = new ChessGame();
    const useSF = await this.ensureReady();
    const counts = { best: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 };
    const accSamples = [];
    const moveReviews = [];
    let worst = null;

    for (let i = 0; i < ucis.length; i++) {
      const uci = ucis[i];
      const mover = g.turn;
      if (mover === playerColor) {
        const res = await this.analyzePosition(g, {
          multiPv: 1,
          depth: useSF ? 10 : 2,
          moveTimeMs: useSF ? 220 : 260,
          skillLevel: 20
        });
        const best = res.lines[0];
        const legalBefore = g.getLegalMoves(mover);
        const mvPlayed = g.moveUci(uci);
        if (!mvPlayed) break;

        let cpLoss = 0;
        let isBest = false;
        if (best) {
          isBest = best.uci === uci;
          if (!isBest) {
            const after = await this.analyzePosition(g, {
              multiPv: 1,
              depth: useSF ? 9 : 2,
              moveTimeMs: useSF ? 160 : 180,
              skillLevel: 20
            });
            const afterBest = after.lines[0];
            const playedScore = afterBest ? -afterBest.scoreCp : 0;
            cpLoss = Math.max(0, best.scoreCp - playedScore);
          }
        }
        const grade = gradeMove(cpLoss, isBest);
        counts[grade.key]++;
        const acc = cpLossToAccuracy(cpLoss);
        accSamples.push(acc);
        const entry = {
          ply: i + 1,
          san: mvPlayed.san,
          bestSan: best ? best.san : mvPlayed.san,
          cpLoss,
          grade
        };
        moveReviews.push(entry);
        if (!worst || cpLoss > worst.cpLoss) worst = entry;
      } else {
        if (!g.moveUci(uci)) break;
      }
      if (onProgress) onProgress(i + 1, ucis.length);
    }

    const avgAcc = accSamples.length > 0
      ? Math.round((accSamples.reduce((a, b) => a + b, 0) / accSamples.length) * 10) / 10
      : 100;

    return {
      engine: useSF ? 'stockfish' : 'local',
      accuracy: avgAcc,
      counts,
      worst,
      moves: moveReviews
    };
  }
}

export const stockfish = new StockfishBridge();
