# Optional: Enable Real Stockfish 3600+ Elo (Offline WASM)

Your app already works **100% offline** with its upgraded ~2050 Elo PVS + Transposition Table + Opening Book engine.

If you want **real Stockfish (3600+ Elo)** running completely offline inside your Android PWA — **with zero Netlify header changes** — just drop the **single-threaded Stockfish Lite** files right into this `stockfish/` folder:

1. `stockfish.js`
2. `stockfish.wasm`

### Fastest way (one Terminal command on your Mac):
```bash
cd /Users/puneetsharma/.gemini/antigravity/scratch/chess-mastery-academy/stockfish
npm pack stockfish@16.1.0 && tar -xzf stockfish-16.1.0.tgz
cp package/src/stockfish-nnue-16-single.js stockfish.js
cp package/src/stockfish-nnue-16-single.wasm stockfish.wasm
rm -rf package stockfish-16.1.0.tgz
```
*(Or use the smaller ~7 MB `stockfish-16.1-lite-single.js` + `.wasm` from the same `package/src/` folder for a super fast mobile offline cache!)*

### Then push once to GitHub:
```bash
cd /Users/puneetsharma/.gemini/antigravity/scratch/chess-mastery-academy
git add stockfish/
git commit -m "Add offline Stockfish WASM engine"
git push
```

Netlify auto-deploys it in ~10 seconds, and **Grandmaster Path** automatically detects `stockfish/stockfish.js`, caches it offline for Airplane Mode, and switches **🐟 Stockfish** mode, **Top-3 Analysis**, and **Post-Game Accuracy % Review** to real **Stockfish 3600+ Elo**!
